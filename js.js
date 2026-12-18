// nhạc
window.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('myAudio');
    const indicator = document.getElementById('audioIndicator');
  
    const playAudio = () => {
      if (!audio.paused || window.__nhacDaTat) return; // khách đã chủ động tắt nhạc
  
      audio.play()
        .then(() => {
          console.log('Phát nhạc thành công');
          indicator.style.display = 'none'; // ẩn cái loa
          removeListeners();
        })
        .catch((err) => {
          console.warn('Trình duyệt chặn phát nhạc:', err);
          // Vẫn giữ loa lại để chờ thao tác khác
        });
    };
  
    const removeListeners = () => {
      ['click', 'scroll', 'touchstart', 'mousemove', 'keydown'].forEach(evt => {
        window.removeEventListener(evt, playAudio);
        document.removeEventListener(evt, playAudio);
      });
    };
  
    // Gán tất cả sự kiện tương tác
    ['click', 'scroll', 'touchstart', 'mousemove', 'keydown'].forEach(evt => {
      window.addEventListener(evt, playAudio);
      document.addEventListener(evt, playAudio);
    });
  });
  
  




  