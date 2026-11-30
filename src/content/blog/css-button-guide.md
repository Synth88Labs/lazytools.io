---
title: "How to Style a Button in CSS (With Hover and Accessibility)"
seoTitle: "How to Style a Button in CSS"
description: "Style a button in CSS: background, padding, border-radius, remove the default border, and add hover and active states. Plus the accessibility rules that matter."
pubDate: 2026-11-30
updatedDate: 2026-11-30
archetype: how-to
tools: ["/css/css-button-generator/"]
keywords:
  - css button
  - how to style a button in css
  - css button hover
  - button css
  - css button styles
  - custom button css
heroImage: /blog/css-button-guide.png
heroAlt: "A styled CSS button with background, padding, rounded corners, shadow and a hover state"
faqs:
  - q: "How do I style a button in CSS?"
    a: "Set a background and text colour, add padding (vertical and horizontal), round the corners with border-radius, remove the default border, and add cursor: pointer. Then add :hover and :active rules for feedback. The LazyTools CSS Button Generator builds all of this with a live preview."
  - q: "How do I add a hover effect to a button?"
    a: "Add a :hover rule that changes the appearance, a common approach is filter: brightness(1.08) to lighten slightly, or a darker background colour. Add an :active rule (like transform: translateY(1px)) so the button presses in when clicked. Include a transition for smoothness."
  - q: "How do I remove the default button border and background?"
    a: "Set border: none and your own background on the button. Browsers add a default grey background and border to <button>, so you override both. Also set cursor: pointer, which browsers do not add automatically to buttons."
  - q: "Should I style a <button> or an <a> as a button?"
    a: "Use a <button> for actions (submit, open, toggle) and an <a> for navigation to another page. They can look identical with the same CSS, but the correct element matters for accessibility and behaviour: screen readers and keyboards treat them differently."
  - q: "How do I make a CSS button accessible?"
    a: "Keep text contrast at 4.5:1 or higher against the background, make the tap target at least about 44px tall, keep a visible focus state for keyboard users, and do not rely on colour alone to convey meaning. Use the semantically correct element (button vs link)."
  - q: "How do I make a full-width button?"
    a: "Set width: 100% (and display: block if needed) so the button fills its container. For a button that is full-width only on mobile, apply width: 100% inside a mobile media query."
  - q: "Do I need a CSS framework to style buttons?"
    a: "No. A few lines of plain CSS style a button completely, no Tailwind, Bootstrap or build step required. Frameworks offer presets, but hand-written CSS gives you full control and no dependency."
draft: false
---

**To style a button in CSS, give it a background and text colour, padding, a border-radius, remove the default border, add `cursor: pointer`, and then add `:hover` and `:active` states for feedback.** That handful of properties turns the plain grey browser default into a polished, branded button. The finishing touches, a subtle hover change, a press effect, and enough colour contrast to be accessible, are what make it feel professional. Design one visually with a live preview using the [CSS Button Generator](/css/css-button-generator/), and here is how each piece works.

<aside class="key-takeaways">
<p class="kt-title">⚡ Key takeaways</p>
<ul>
<li><strong>Core:</strong> background, text colour, padding, <code>border-radius</code>, <code>border: none</code>, <code>cursor: pointer</code></li>
<li><strong>Feedback:</strong> a <code>:hover</code> change and an <code>:active</code> press effect, with a <code>transition</code></li>
<li><strong>Accessibility:</strong> 4.5:1 text contrast, ~44px tap height, visible focus</li>
<li><strong>Use the right element:</strong> <code>&lt;button&gt;</code> for actions, <code>&lt;a&gt;</code> for navigation</li>
<li><strong>No framework needed</strong>, a few lines of plain CSS is enough</li>
</ul>
</aside>

<figure>
<img src="/blog/infographic-css-button.svg" alt="A CSS button broken down: background, padding, border-radius, no border, cursor pointer, and a hover state" width="1200" height="680" loading="lazy" />
<figcaption>Six properties for the button, two pseudo-classes for the feel.</figcaption>
</figure>

## The core button

Here is a complete, good-looking button in a few lines:

```css
.button {
  background: #1d87f1;
  color: #ffffff;
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.05s ease;
}
```

Each line earns its place:

- **`background` and `color`** set the fill and text colour, your brand colours go here.
- **`padding: 12px 24px`** gives the button breathing room (vertical then horizontal). Cramped buttons look cheap and are hard to tap.
- **`border: none`** removes the default browser border; you supply your own look.
- **`border-radius`** rounds the corners (0 for sharp, large for pill-shaped).
- **`cursor: pointer`** shows the hand cursor, browsers do not add this to `<button>` automatically, so it is easy to forget.
- **`transition`** makes the hover and press changes smooth rather than instant.

## Add hover and active states

A button should respond when you interact with it. Two pseudo-classes do this:

```css
.button:hover { filter: brightness(1.08); }
.button:active { transform: translateY(1px); }
```

- **`:hover`** fires when the pointer is over the button. Lightening it slightly with `filter: brightness()` is a clean, colour-agnostic way to signal interactivity (it works whatever the background colour). A darker background also works.
- **`:active`** fires while the button is being pressed. Nudging it down a pixel with `transform: translateY(1px)` gives a satisfying "pressed" feel.

These small cues are what separate a static-looking box from a button that feels clickable. MDN's [`<button>` element reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button) covers the element itself.

## Button or link? Use the right element

A button and a link can look identical, but they are not interchangeable:

- Use **`<button>`** for an **action**: submitting a form, opening a dialog, toggling something.
- Use **`<a>`** for **navigation**: going to another page or URL.

This matters for accessibility and behaviour. Screen readers announce them differently, keyboards activate them differently (Space for buttons, Enter for links), and search engines follow links, not buttons. Style whichever is correct with the same CSS, but pick the element by what it *does*, not how it looks.

## Make it accessible

A pretty button that people cannot use is a failure. Four rules cover most of it:

- **Contrast.** The text must have at least a **4.5:1** contrast ratio against the button background (3:1 for large text). Check it with a [contrast checker](/color/contrast-checker/).
- **Tap target size.** Aim for around **44px tall** so it is easy to tap on touch screens. Padding usually gets you there.
- **Visible focus.** Keyboard users need to see which button is focused. Do not remove the focus outline without replacing it with a clear `:focus-visible` style.
- **Not colour alone.** Do not rely only on colour to signal state (for example disabled). Pair it with opacity, text or an icon.

## Variations you will want

A few common tweaks:

- **Outline / ghost button:** transparent background with a coloured border and text, for secondary actions.
- **Full-width button:** `width: 100%` so it fills its container, common on mobile.
- **Pill button:** a large `border-radius` (like `9999px`) for fully rounded ends.
- **Disabled state:** lower the opacity and set `cursor: not-allowed` on `[disabled]`.
- **Icon + text:** use `display: inline-flex; align-items: center; gap: 8px` to line up an icon with the label.

The [CSS Button Generator](/css/css-button-generator/) lets you dial in the colours, padding, radius and shadow visually and copies the CSS, including the hover and active states, so you can start from a solid base and tweak from there.

## Build your button

Styling a button is one of the most useful bits of CSS to know: background, padding, radius, no border and a pointer cursor for the look, a hover and active state for the feel, and the accessibility basics so everyone can use it. No framework required.

Design yours with the [CSS Button Generator](/css/css-button-generator/), a live preview and copyable CSS with hover included, then polish it with the [box-shadow generator](/css/box-shadow-generator/) and [border-radius generator](/css/border-radius-generator/) in the [CSS and design toolkit](/css/).

*The button element is documented in MDN's [`<button>` reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button).*
