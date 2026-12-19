# Floral assets

Generated with the built-in imagegen tool, transparent background. Ivory and sage assets are used for nhatrai; separately generated burgundy assets are used for nhagai. CSS selects the correct files without downloading the inactive theme. Original files are preserved in the Codex generated_images directory.

- `ivory-roses-lower-left.png`: Photorealistic transparent corner ornament, three ivory garden roses, white baby’s breath, sage eucalyptus and olive leaves. Airy asymmetrical lower-left crescent with trailing stems upward/right. Soft natural light; no text, frame, ribbon, vase or backdrop.
- `ivory-rose-upper-right.png`: Photorealistic transparent upper-right spray, one ivory garden rose, two cream rosebuds, sage eucalyptus and baby's breath trailing down/right and a short branch left. Soft natural light; no text, frame, ribbon, vase or backdrop.

## Bride-side red variants

Generated using the built-in imagegen editing tool with the corresponding ivory asset as reference, transparency preserved.

- `burgundy-roses-lower-left.png`: Edit the transparent wedding floral corner for a burgundy red and warm ivory bride-side invitation. Change only the three main ivory roses to deep crimson / burgundy with realistic petal shading. Preserve the lower-left silhouette, all green foliage, white baby's breath, scale, photographic texture and transparent background. No new objects or lettering.
- `burgundy-rose-upper-right.png`: Edit the transparent upper-right corner for the same burgundy red theme. Change only the large ivory rose and both rosebuds to deep crimson / burgundy. Preserve composition, silhouette, green foliage, white baby's breath, scale, texture and transparency. No new objects or lettering.

Both palettes use identical CSS corner anchors. The lower-left ornament hugs the bride photo's rounded lower-left corner. The upper-right ornament is rotated -90 degrees to hug the groom photo's rounded upper-left corner. The ornament shares the photo's rotated wrapper so hover and responsive resizing keep the attachment aligned.

## New distinct botanical decorations (both palettes)

Six newly generated photographic floral assets per palette, cropped from two
transparent sprite sheets and saved as individual PNGs. Each is used in one
specific section; the original rose cutouts now remain on the portraits only.

| Asset suffix | Sage / groom | Red / bride | Placement |
| --- | --- | --- | --- |
| intro-sweep | Lisianthus | Sweet pea | Introduction, upper left |
| intro-spray | Jasmine | Cherry blossom | Introduction, upper right |
| invite-bloom | Ranunculus and olive | Dahlia and olive | Reception invitation, upper right |
| ceremony-spray | Chamomile and daisies | Camellia and baby's breath | Ceremony, lower left |
| album-crescent | Magnolia | Orchid | Album, centered above heading |
| rsvp-bloom | Peony and hydrangea | Red and blush peonies | RSVP, lower left |

The artwork is rendered as transparent backgrounds and keeps the existing
motion and reduced-motion settings. No shared floral corner is reused across
these sections.

## Additional artwork for the remaining sections

Two new eight-specimen transparent imagegen sheets and a separate two-bouquet
opening sheet were split at clear
transparent seams and trimmed to each specimen's alpha bounds, retaining the
full stems and petals. These eighteen separate PNGs are never reused between
sections; the theme selects one palette at a time.

| Asset suffix | Sage / groom | Red / bride | Section |
| --- | --- | --- | --- |
| opening-gardenia / opening-amaryllis | Ivory gardenia and fern | Wine-red amaryllis and buds | Outside envelope |
| hero-calla | White calla lilies | Wine-red calla lilies | Main couple photo |
| calendar-freesia | Ivory freesia | Red and blush freesia | Calendar heading |
| countdown-bells | Lily of the valley | Bleeding heart | Countdown footer |
| map-anemone | Ivory anemone | Red anemone | Location footer |
| family-tulips | Ivory tulips | Red and pink tulips | Two families |
| quote-cosmos | White cosmos | Red and pink cosmos | Invitation letter |
| finale-hellebore | Green hellebore | Wine and pink hellebore | Thank-you |
| gift-posy | Snowdrops | Miniature carnations | Gift dialog |

`florals.css` paints the new cutouts in the existing frame without increasing
the frame's height. Translucent artwork sits behind any overlapping text,
while an independently scaled corner ornament decorates the opening envelope.
The motif collision detector treats these new ornaments as
obstacles, just like existing floral assets.
