# PRD: Post-purchase upsell, Content & design

Nov 30, 2026 · Sarthak

## What this PRD covers

This PRD is for the **Content & design** step of the post-purchase upsell editor.

It is the 4th button in the step bar at the top: Placement → Trigger → Offers → **Content & design**. Everything below is a change on this step.

**Use it with the prototype.** The prototype and this doc match. To see each feature:

1. Open the prototype. It opens straight on **Content & design**, with a sample product (Asmani Blue Socks).
2. Try each setting below. The preview on the right shows the result.
3. Everything outside this step is turned off in the prototype: the other steps, back, Save as draft, Publish and the sidebar links. They are not part of this PRD.
4. To start again with the defaults, open the link in a new tab.

**One main rule.** Every setting must work on the real Shopify page, not only in our preview. Shopify only lets apps use its own building blocks on that page. So each setting below lists the Shopify option to use. If Shopify does not allow it, use the “If not allowed” option.

**Screen layout and flow.** Settings on the left, live preview on the right.

1. When the merchant opens Content & design, they see 3 cards: **Settings** (open), **Timer** (closed) and **Upsell product** (closed).
2. Below the cards is the **⊕ Add section** button.
3. The merchant clicks a card to open it and change its settings. Clicking the card header again closes it.
4. The preview on the right shows every change right away.

Every time the merchant comes to this step, the Settings card is open and the Timer and Upsell product cards are closed.

## Settings card

The first card at the top of the list, above the Timer. It holds settings for the whole page. Click it to open.

### 1. Template

The template sets the layout of the Upsell product card: where the picture, details and price box sit. It does not change text, colours or other settings.

**What the merchant sees:** 3 cards with a small picture of each layout, no text. The picked card has a filled radio button. Default: **Without shipping**.

| Template | Laptop view | Phone view | Price box |
| --- | --- | --- | --- |
| Shipping on the side | Picture on the left. Details, price box and buttons on the right. | Picture and details side by side. Price box and buttons full width below. | Shown |
| Shipping at the bottom | Picture on top, then details, then price box and buttons. | Same, stacked. | Shown |
| Without shipping | Picture on top, then details and buttons. | Same, stacked. | Hidden |

**Price box:** shows Subtotal, Shipping, Taxes and Total, above the buttons. The numbers are real: Shopify works out the cost of adding the product for that buyer (including shipping and tax), and we show it. The prototype shows sample values.

**How to build it on Shopify:** use Shopify's layout component. Two columns for “Shipping on the side”, one column for the other two. Set a different layout for phone and laptop, so phone shows picture and details side by side with the price box below.

**Preview:** picking a template changes the product card in the preview right away, on both laptop and phone.

### 2. Use my store's checkout look

A toggle under Template. **On by default.** The merchant can turn it off.

- **On:** the preview uses the store's own checkout look (button colour, accent colour, font, button corner shape), read from the store's Shopify checkout branding. Nothing else shows in the card. There is nothing to edit.
- **Off:** the preview uses our plain default look.
- No Button shape option. No “Open checkout branding settings” button.

**What the toggle reads and changes (if Shopify allows it):**

| Reads from the store's checkout branding | Changes in the preview |
| --- | --- |
| Button colour | The “Add to order” button background |
| Accent colour | The “No thanks” link and other links |
| Font (heading and body) | All text on the upsell page |
| Button corner shape | How round the “Add to order” button is |

It only **reads**. It never changes anything in Shopify. It does not change Price colour, layout, text, or the Timer and Upsell product settings.

**Developers: please check these before building.** We will change this feature based on the answers.

1. **Can our app read the store's checkout branding?** Shopify's branding API needs a Shopify Plus or development store. The old `checkoutBranding` query is deprecated; the new one is `checkoutAndAccountsConfiguration`. Check if non-Plus stores can be read at all.
2. **Does the post-purchase page use the checkout branding?** Shopify's docs list checkout, checkout UI extensions and customer accounts, but do not mention post-purchase pages. Test it on a store: change the checkout button colour and font, then open a post-purchase upsell.

### 3. Price colour

| Setting | What the merchant can pick | Default | Shopify option |
| --- | --- | --- | --- |
| Price colour | Red, Green, Black | Red | Text tone on the discounted price: `critical` (red), `success` (green), default (black) |

It colours only the discounted price next to the product name. The exact shade of red or green comes from Shopify. This works on the live page and does not depend on the toggle.

## Timer

A coloured box at the top of the page. It shows a countdown and a short message. It is the first section by default.

| Setting | What the merchant can pick | Default | Shopify option |
| --- | --- | --- | --- |
| Background | Green (Success), Yellow (Warning), Red (Critical), Blue (Info) | Green | Banner tone: `success`, `warning`, `critical`, `info` |
| Icon | On / off | On | Show or hide the icon image |
| Icon image | 3 built-in icons (Discount badge, Gift, Clock), or **Select image** to pick an image from the store's Shopify Files. Shows only when Icon is on. | Discount badge | Image. Built-in icons are our own images. A Shopify Files image uses its Shopify CDN link (`cdn.shopify.com`). |
| Icon colour | Orange, Red, Green, Blue, Gray. Shows only for the built-in icons. | Orange | A separate image for each built-in icon and colour |
| Timer | On / off | On | Our own countdown (app logic) |
| Minutes | Any whole number, 1 to 60 | 15 | Our own countdown (app logic) |
| Title | Free text. `{first_name}` adds the buyer's first name. | “It’s not too late to add this to your order at a special discount!” | Text |
| Font size | 12, 14, 16, 18, 24 | 14 | Shopify's 5 text sizes, one per value |
| Alignment | Left, centre, right (one button that switches) | Left | Text alignment `start`, `center`, `end` |
| Bold | On / off | Off | Bold text |
| Italic | On / off | Off | Italic text |
| Text colour | Neutral, Subdued, Green, Yellow, Red | Neutral | Text tone: default, `subdued`, `success`, `warning`, `critical` |
| Padding top | Slider, 1 to 4 | 2 | One Shopify spacing step per value (1 = `extraTight`, 2 = `tight`, 3 = `base`, 4 = `loose`) |
| Padding bottom | Slider, 1 to 4 | 2 | Same as Padding top |
| Width | Slider, 1 to 100% | 100% | Max width of the box, as a part of the column (50% = 0.5) |

**How the timer works**

- The countdown shows as MM:SS and starts when the buyer reaches the page.
- Timer off: the countdown hides, the title stays. The box keeps the same height, and the title moves to the middle of the box (top to bottom).
- Icon off: the icon hides. The countdown stays above the title, at the same size, and the box keeps the same height.

**Icon from Shopify Files**

1. The merchant clicks the **Select image** button next to the built-in icons.
2. The **Select image** window opens (see below).
3. The merchant ticks an image and clicks **Done**. It becomes the icon. It shows as a 4th tile next to the built-in icons, and the file name shows under them.
4. Icon colour hides for these images, because the image keeps its own colours.
5. To go back, the merchant clicks a built-in icon.

**Select image window** (same for the Timer icon and the Image section)

It looks and works like Shopify's own file picker:

- Title “Select image” and a close (✕) button.
- **Search files** box. Typing filters the images by file name.
- **Sort** and grid/list view buttons.
- Filters: **File size**, **Used in**, **Product**.
- An upload box with **Add files**, **Generate image** and “Drag and drop images”.
- A grid of the store's images. Each shows a tick box, a preview, the file name and the type (PNG, JPG, WEBP).
- The merchant can tick one image. Ticking another one moves the tick.
- **Cancel** closes without a change. **Done** is greyed out until an image is ticked. Done saves the image and closes the window.
- In the prototype, Sort, view, filters, Add files and Generate image are for show only.

**Developers:**

- Best option: open Shopify's own picker with App Bridge (the resource picker for files, if available). Otherwise build this window with Polaris, using the store's files.
- Read the store's images with Shopify's `files` query (needs the `read_files` scope). Show only images.
- Save the image's CDN link (`cdn.shopify.com/...`) with the section settings. Show it on the page with Shopify's Image component. For the Timer, use the same size as the built-in icons.
- **Add files**: upload with `stagedUploadsCreate` + `fileCreate` (needs `write_files`). **Generate image** is Shopify's own feature; check if apps can use it. Please check both before building.
- If the picked file is later deleted from Shopify Files, fall back to the Discount badge (Timer) or the offer banner (Image).

**If not allowed:** Padding becomes one dropdown (None, Small, Medium, Large). Width is removed and the box fills the column.

**Not included:** underline and custom colour codes. Shopify does not support them on this page.

## Upsell product

The card that shows the offer: picture, name, price, options and buttons. It can't be deleted or hidden, because without it there is no offer. Its settings are in 5 groups. Click a group to open it.

### 1. Layout

| Setting | What the merchant can pick | Default | Shopify option |
| --- | --- | --- | --- |
| Padding top / bottom | Slider, 1 to 4 | 2 | Same as the Timer |
| Width | Slider, 1 to 100% | 100% | Same as the Timer |

### 2. Image

| Setting | What the merchant can pick | Default | Shopify option |
| --- | --- | --- | --- |
| Size | Slider, 40 to 100%. Works in every template. In side-by-side templates it makes the photo column wider or narrower, and the text column takes the rest. | 82% | Nearest Shopify image size (by column size or aspect ratio) |
| Border | On / off | Off | Put the image inside a box with a border |
| Carousel | On / off | Off | Up to 3 small photos of the product show in a row under the main photo. The buyer clicks a small photo to show it as the main photo. The selected one has a dark border. Use only the offered product's own images from Shopify (never other products or other colours). If the product has only 1 image, hide the row. Build with Shopify's Image and Pressable components (no ready-made carousel in Shopify). |

The product photo is always shown. There is no switch to hide it.

### 3. Product details

| Setting | What it does | Default |
| --- | --- | --- |
| Show product title | Shows the product name | On |
| Show description | Shows the product description from Shopify | Off |
| Show reviews | Shows star rating and count, e.g. “★ 4.6 (128)”. Works only if the merchant uses Judge.me. | Off |
| Quantity selector | Lets the buyer pick how many to add | Off |
| Discount badge | Small tag like “20% OFF”. Shopify has no badge, so build a small box with text. | On |

**How reviews work**

We don't collect reviews ourselves. We show reviews from the merchant's review app. For now we integrate with **Judge.me** only.

1. If the merchant uses Judge.me, they connect it in our app settings.
2. Our server gets each product's rating and review count from Judge.me, and saves a copy for speed.
3. The page shows the stars and count under the product name.
4. If the merchant doesn't use Judge.me (or hasn't connected it), the Show reviews switch is greyed out and can't be turned on. Under it, the editor shows “Works only if you use Judge.me. Connect it in app settings.” Nothing shows on the page.
5. If the product has no reviews, nothing shows.

Other review apps: to be checked. If our merchants use other review apps, we check if they have an API we can use, and add them the same way (see open questions).

### 4. Product variants

| Setting | What it does | Default |
| --- | --- | --- |
| Show out of stock variants | On: out of stock options show but can't be picked. Off: they are hidden. | Off |
| Show single-option variant selectors | On: show the picker even when there is only one choice | Off |
| Variant preselection | Which option is picked first: First available, Same as ordered, or None | First available |

### 5. Buttons

| Setting | What it does | Default |
| --- | --- | --- |
| CTA text | Text on the main button. `{{new_total}}` shows the new order total. | Add to order |
| Decline text | Text the buyer clicks to skip the offer | No thanks |
| Decline button style | Link: plain text. Button: outlined button. | Link |
| Show “OR” separator | Shows “OR” between the two buttons | On |

## Add section

Below the cards is a **⊕ Add section** button. Click it to see 4 choices: **Timer, Text, Image, FAQ**.

- Click a choice: the new section is added and its card opens. Other cards close.
- New sections go to the bottom. Only Image goes above the Upsell product, so the picture sits over the offer.
- Drag the ⠇ handle to change the order. Click the bin icon to delete.
- There is no hide (eye) icon on any card.

### Timer

Same as the Timer section above.

### Text

A heading and a short paragraph, to explain the offer.

| Setting | What the merchant can pick | Default | Shopify option |
| --- | --- | --- | --- |
| Title | Free text, with the same toolbar as the Timer title (size, alignment, bold, italic, colour) | Size 18, centre, bold, Neutral | Same as the Timer title |
| Paragraph | Free text, same toolbar | Size 12, centre, Subdued | Same as the Timer title |
| Padding top / bottom | Slider, 1 to 4 | 2 | Same as the Timer |
| Width | Slider, 1 to 100% | 100% | Same as the Timer |

### Image

A banner or the product photo, shown above the offer.

| Setting | What the merchant can pick | Default | Shopify option |
| --- | --- | --- | --- |
| Select image | A **Select image** button opens the Select image window (same as the Timer icon). The merchant picks any image from the store's Shopify Files. Before that, the offer banner shows. | Offer banner | Image. A picked image uses its Shopify CDN link. The default banner is made or stored by our server. |
| Size | Slider, 40 to 100% | 100% | Max width of the image, as a part of the column |
| Padding top / bottom | Slider, 1 to 4 | 2 | Same as the Timer |

### FAQ

Two questions with answers, to clear doubts before the buyer accepts.

| Setting | What the merchant can pick | Default |
| --- | --- | --- |
| Question 1 and Answer 1 | Free text | “Will this ship with my order?” |
| Question 2 and Answer 2 | Free text | “Can I return it?” |
| Padding top / bottom | Slider, 1 to 4 (same as the Timer) | 2 |

The first answer shows open. The buyer taps a question to open or close its answer. Shopify has no ready-made open/close box, so build it with a plain button that shows or hides the answer.

## Live preview

The right side shows the post-purchase page as the buyer will see it. It changes the moment the merchant changes anything on the left.

### What changes the preview

| Merchant does this | Preview does this |
| --- | --- |
| Changes any setting (text, colour, size, padding, width, switches) | Updates right away |
| Adds, deletes or drags a section | Adds, removes or moves that section on the page |
| Picks a template in the Settings card | Changes the product card layout (see Settings card → Template) |
| Picks a product in the Offers step | Shows that product's picture, name and price. No product yet: a grey “Your product” box with disabled buttons. |
| Turns the Timer on | The countdown runs live in the preview |

### Sync with the template

When the merchant picks a template in the Settings card, the product card in the preview changes layout at once, on laptop and phone. The layouts are in **Settings card → 1. Template** above.

### Two modes: laptop and phone

- Two buttons at the top of the preview: **laptop** and **phone**.
- Laptop shows the wide page. Phone shows a phone-sized frame.
- The same settings apply to both. Only the layout adapts to the screen.

### Bigger preview (maximise and close)

- The **expand button** (↗) at the top right opens the preview bigger, in a pop-up over the editor.
- The pop-up has its own laptop / phone buttons.
- The **✕ button**, or clicking outside the pop-up, closes it and goes back to the normal preview.
- Buttons in the pop-up are for show only, same as the normal preview.

### Other behaviour

- **Stays in view:** on wide screens (1100px and up) the preview stays still while the settings scroll. On smaller screens it moves below the settings.
- **Resize:** drag the handle between settings and preview to make the preview wider or narrower.
- **Buttons don't click:** the buttons in the preview (Add to order, No thanks) are for show only. Clicking them does nothing. There is no Replay link.
- **Same as live:** the preview uses the same Shopify options as the live page, so what the merchant sees is what the buyer gets.

## Saved data

Save the settings for each upsell. The page is a list of sections, in order. A suggested shape:

```json
{
  "sections": [
    { "type": "timer", "bg": "green", "icon": true, "iconImage": "badge", "iconColor": "orange",
      "timer": true, "minutes": 15,
      "text": "It’s not too late to add this to your order at a special discount!",
      "size": 14, "align": "left", "bold": false, "italic": false, "tone": "neutral",
      "paddingTop": 2, "paddingBottom": 2, "width": 100 },
    { "type": "product", "paddingTop": 2, "paddingBottom": 2, "width": 100,
      "image": { "size": 82, "border": false, "carousel": false },
      "details": { "title": true, "description": false, "reviews": false, "quantity": false, "badge": true },
      "variants": { "showOutOfStock": false, "singleOption": false, "preselect": "first_available" },
      "buttons": { "cta": "Add to order", "decline": "No thanks", "declineStyle": "link", "orSeparator": true } }
  ]
}
```

`iconImage` is `badge`, `gift`, `clock`, or the Shopify Files CDN link of the picked image. The Image section saves `image` as `banner` or the CDN link.

Save what the merchant picked (e.g. padding 2, size 14). Turn it into the Shopify option only when showing the page. Then the mapping can change later without touching saved data.

## Edge cases

| Case | What happens |
| --- | --- |
| Text uses `{first_name}` but the buyer has no first name | Remove `{first_name}` and any comma or space next to it. The preview always uses the sample name “Alex”. |
| Merchant clears a Text title or paragraph | The default text comes back |
| FAQ question has no answer | That question is hidden. If no question has an answer, the FAQ section is hidden. |
| Merchant doesn't use Judge.me, or the product has no reviews | No reviews line |
| Merchant tries to remove the Upsell product | Not possible. The card has no delete or hide icon. |
| Shopify does not allow a setting on the page | Use the “If not allowed” option for that setting |

## Acceptance criteria

- [ ] Every setting in this PRD is in the editor, with the same choices and defaults as the prototype.
- [ ] Every change shows in the preview right away.
- [ ] On a test order, the live post-purchase page looks the same as the preview, on phone and desktop.
- [ ] Padding, font size, colours and width use Shopify options only. No custom CSS.
- [ ] Timer, Text, Image and FAQ can be added, moved by drag and deleted. The Upsell product can't be deleted or hidden.
- [ ] The countdown counts down from the set minutes on the live page.
- [ ] `{{new_total}}` in the button shows the right new total.
- [ ] Reviews show only when the merchant uses Judge.me, has connected it, and the product has reviews.
- [ ] After saving and reopening, every setting is exactly as it was.

## Open questions

- [ ] Italic: does the post-purchase page support italic text? If not, remove Italic.
- [ ] Font size: which Shopify size name matches 12, 14, 16, 18 and 24 on the post-purchase and thank-you pages?
- [ ] Background: do all 4 tones work on both pages?
- [ ] Padding and width: do the 4 spacing steps and max width work on both pages? If not, use the “If not allowed” option.
- [ ] Product image: which Shopify options match Size and Border?
- [ ] Judge.me: can we get rating and review count per product from their API, and what are the limits?
- [ ] Other review apps: which review apps do our merchants use (e.g. Loox, Yotpo, Okendo, Stamped)? Do they have an API for rating and review count per product?
- [ ] Image banner: do we make it on our server, or let merchants upload their own?
- [ ] Store checkout look: can our app read checkout branding on non-Plus stores?
- [ ] Store checkout look: does the post-purchase page use the checkout branding (button colour, accent, font)?
- [ ] Timer at 00:00: stop at 00:00, hide the timer, or hide the whole offer?
- [ ] Timer on page refresh: does the countdown continue or start again?
- [ ] Out of stock: if every option of the upsell product is out of stock, skip the offer page?
