# Lucas Kpatah: portfolio

My portfolio, told as a brain. Scroll in and each region becomes a project. Keep going past the end and a black hole takes you back to the start.

Live: https://lucaskpatah.github.io

## How it works

One page, no framework. The brain, the particles and the black hole are drawn in WebGL with three.js and custom shaders.

| File | What it does |
|---|---|
| `src/body.html` | All the words |
| `src/base.css`, `src/page.html` | Layout and styles |
| `src/core.js` | Particle shapes, the optimiser race, scrolling |
| `src/scene.js` | The brain, the professor and the black hole |
| `src/feedback.html`, `.css`, `.js` | The feedback creature, sent through Web3Forms |
| `src/fit.css` | Small and sideways screens, and the plain page shown when 3D is not available |
| `share.jpg`, `icon.svg` | Link preview image and tab icon |
| `src/build.py` | Joins everything into `index.html` |

To change something, edit a file in `src`, then run:

```
cd src
python build.py
```
