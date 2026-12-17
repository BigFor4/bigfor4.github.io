# -*- coding: utf-8 -*-
"""
Tách danh sách khách mời thành 2 bảng NHÀ TRAI / NHÀ GÁI và tạo link thiệp riêng cho từng người.

Cách chạy (trong thư mục repo):
    py tools/tao_link_khach.py
    py tools/tao_link_khach.py --base https://<ten-github>.github.io/thiep-cuoi-dang-diep/

Đầu vào : khach-moi/Danh_Sach_Khach_Moi.xlsx  (file gốc của bạn)
Đầu ra  : khach-moi/Link_Thiep_Khach_Moi.xlsx  (2 sheet "Nhà trai", "Nhà gái")

Quy tắc chọn bên:
  - Cột D "Bên mời" có ghi "Nhà trai"/"Nhà gái" thì theo cột đó.
  - Cột D để trống: sheet tên "Nhà gái" => nhà gái, các sheet còn lại => nhà trai.
Tên trên thiệp: bỏ phần trong ngoặc, vd "Huy 9A (Làng Hạ)" -> "Huy 9A".
Muốn sửa tên hiển thị thì sửa cột "Tên trên thiệp" rồi chạy lại với --tu-file-link.
"""
import argparse
import os
import re
import sys
from urllib.parse import quote

import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "khach-moi", "Danh_Sach_Khach_Moi.xlsx")
OUT = os.path.join(ROOT, "khach-moi", "Link_Thiep_Khach_Moi.xlsx")
DEFAULT_BASE = "https://bigfor4.github.io/thiep-cuoi-dang-diep/"

SIDES = {"nhatrai": "Nhà trai", "nhagai": "Nhà gái"}
FIRST_DATA_ROW = 6  # dòng 1-5 là tiêu đề/tổng hợp


def side_of(sheet_title, value):
    v = (value or "").strip().lower()
    if "gái" in v or "gai" in v:
        return "nhagai"
    if "trai" in v:
        return "nhatrai"
    return "nhagai" if sheet_title.strip().lower() == "nhà gái" else "nhatrai"


def display_name(name):
    name = re.sub(r"\([^)]*\)", "", name)
    return re.sub(r"\s+", " ", name).strip()


def make_link(base, vitri, ten):
    return f"{base}?vitri={vitri}&khachmoi={quote(ten)}"


def read_guests(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    guests = []
    for ws in wb.worksheets:
        header = [str(c.value or "").strip().lower() for c in ws[FIRST_DATA_ROW - 1]]
        if "họ và tên" not in header:
            continue  # sheet tổng hợp
        col = {h: i for i, h in enumerate(header)}
        for row in ws.iter_rows(min_row=FIRST_DATA_ROW, values_only=True):
            name = row[col["họ và tên"]] if len(row) > col["họ và tên"] else None
            if not name or not str(name).strip():
                continue
            get = lambda key: (row[col[key]] if key in col and col[key] < len(row) else None)
            guests.append(
                {
                    "sheet": ws.title,
                    "nhom": get("nhóm khách") or ws.title,
                    "ho_ten": str(name).strip(),
                    "vitri": side_of(ws.title, get("bên mời")),
                    "quan_he": get("mối quan hệ") or "",
                    "ghi_chu": get("ghi chú") or "",
                }
            )
    return guests


def write_output(guests, base, path):
    wb = openpyxl.Workbook()
    wb.remove(wb.active)
    head_fill = PatternFill("solid", fgColor="83040D")
    head_font = Font(bold=True, color="FFFFFF")
    cols = ["STT", "Nhóm", "Họ tên (danh sách gốc)", "Tên trên thiệp", "Mối quan hệ",
            "Link thiệp", "Đã gửi?", "Ghi chú"]
    widths = [6, 14, 30, 24, 14, 70, 10, 24]

    for vitri, title in SIDES.items():
        ws = wb.create_sheet(title)
        ws.append(cols)
        for i, c in enumerate(ws[1]):
            c.fill, c.font = head_fill, head_font
            ws.column_dimensions[get_column_letter(i + 1)].width = widths[i]
        rows = [g for g in guests if g["vitri"] == vitri]
        # Bỏ ngoặc chỉ khi không làm 2 người khác nhau thành trùng tên
        short = {}
        for g in rows:
            short.setdefault(display_name(g["ho_ten"]), set()).add(g["ho_ten"])
        for n, g in enumerate(rows, 1):
            d = display_name(g["ho_ten"])
            ten = g.get("ten_thiep") or (d if len(short[d]) == 1 else g["ho_ten"])
            link = make_link(base, vitri, ten)
            ws.append([n, g["nhom"], g["ho_ten"], ten, g["quan_he"], link, "", g["ghi_chu"]])
            cell = ws.cell(row=n + 1, column=6)
            cell.hyperlink = link
            cell.font = Font(color="0563C1", underline="single")
        ws.freeze_panes = "A2"
        ws.auto_filter.ref = ws.dimensions

    info = wb.create_sheet("Hướng dẫn")
    for line in [
        ["Link gốc", base],
        ["Mẫu link", base + "?vitri=nhatrai&khachmoi=Tên khách"],
        ["vitri", "nhatrai = thiệp nhà trai (Thôn Trung Hạ), nhagai = thiệp nhà gái (Thôn Cốc Thượng)"],
        ["Sửa tên", "Sửa cột 'Tên trên thiệp' rồi chạy: py tools/tao_link_khach.py --tu-file-link"],
    ]:
        info.append(line)
    info.column_dimensions["A"].width = 12
    info.column_dimensions["B"].width = 100
    for r in info.iter_rows():
        for c in r:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    wb.save(path)


def read_from_link_file(path):
    """Đọc lại file link (khi đã sửa cột 'Tên trên thiệp')."""
    wb = openpyxl.load_workbook(path)
    guests = []
    for vitri, title in SIDES.items():
        if title not in wb.sheetnames:
            continue
        for r in wb[title].iter_rows(min_row=2, values_only=True):
            if not r[2]:
                continue
            guests.append({"nhom": r[1], "ho_ten": r[2], "ten_thiep": r[3], "quan_he": r[4] or "",
                           "vitri": vitri, "ghi_chu": r[7] or ""})
    return guests


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default=DEFAULT_BASE, help="Địa chỉ trang thiệp sau khi đưa lên mạng")
    ap.add_argument("--src", default=SRC)
    ap.add_argument("--out", default=OUT)
    ap.add_argument("--tu-file-link", action="store_true",
                    help="Tạo lại link từ file Link_Thiep_Khach_Moi.xlsx (giữ tên đã sửa tay)")
    a = ap.parse_args()
    base = a.base if a.base.endswith("/") else a.base + "/"

    guests = read_from_link_file(a.out) if a.tu_file_link else read_guests(a.src)
    write_output(guests, base, a.out)
    for vitri, title in SIDES.items():
        print(f"{title}: {sum(1 for g in guests if g['vitri'] == vitri)} khách")
    print("Đã tạo:", a.out)


if __name__ == "__main__":
    main()
