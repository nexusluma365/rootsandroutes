# Reusable Globe Animation

This folder contains the extracted Roots & Routes globe/sphere animation as a portable HTML/CSS component.

## Files

- `globe.css` - all globe layout, rotation, cloud overlay, lighting, shadow, float animation, CTA styling, and responsive behavior.
- `assets/earth-map.png` - local copy of the flat earth texture used by the rotating sphere.
- `assets/earth-clouds.png` - local copy of the cloud texture that was previously loaded from `threejs.org`.
- `demo.html` - standalone demo you can open in a browser.

## Usage

Copy the whole `reusable-globe-animation` folder into another project, then include the stylesheet:

```html
<link rel="stylesheet" href="reusable-globe-animation/globe.css">
```

Add the markup where you want the animation:

```html
<div class="rr-globe-stage" aria-label="Rotating earth globe">
  <div class="rr-trip-globe-wrap" aria-hidden="true">
    <div class="rr-trip-globe"></div>
  </div>
  <a href="#signup" class="rr-globe-cta">
    <small>7-Day Trial Access</small>
    <span>Book Your Next Trip</span>
  </a>
</div>
```

For a globe without the button, remove the `rr-globe-cta` link.

## Customization

Override these CSS variables on `.rr-globe-stage`:

```css
.rr-globe-stage {
  --rr-globe-button-start: #ff8a2a;
  --rr-globe-button-end: #d94e00;
  --rr-globe-heading-font: "Oswald", Impact, "Arial Narrow", sans-serif;
  --rr-globe-body-font: "Open Sans", Arial, sans-serif;
}
```

If the `assets` folder moves, update the texture variables:

```css
.rr-globe-stage {
  --rr-globe-earth-texture: url("/path/to/earth-map.png");
  --rr-globe-cloud-texture: url("/path/to/earth-clouds.png");
}
```
