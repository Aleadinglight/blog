---
title: 'What is a force?'
description: 'A force is a push or pull with a size and a direction, and the sum of all forces on a body decides how its motion changes.'
pubDate: '2026-12-31'
tags: ['physics']
---

A box on the floor stays still even though gravity pulls on it all the time. It starts to move when someone pushes it. Both facts follow from one idea: what matters is the sum of all the forces, not any single one. This post uses one example, a 2 kg box on a flat floor, pushed sideways with 10 N. Friction is left out here and covered in [How does friction work?](/blog/posts/how-does-friction-work/).

![A 2 kg box on a flat floor. The normal force of 19.6 N points up, the weight of 19.6 N points down, and a push of 10 N points right.](../../data/forces-on-a-box.svg)

| | What it is | Formula |
|---|---|---|
| **1. Force** | a push or pull on a body | $\vec F$, in newtons (N) |
| **2. Net force** | all forces on the body added together | $\vec F_{net} = m\vec a$ |
| **3. Weight and normal force** | gravity's pull and the floor's push back | $W = mg$, and here $N = W$ |

## The forces on a box

### 1. Force

A force is a push or pull that one body exerts on another. It has a size and a direction, so it is a vector and is drawn as an arrow. The unit is the newton: 1 N gives a 1 kg body an acceleration of 1 m/s².

### 2. Net force

The net force is the vector sum of every force on the body. Newton's second law links it to the mass $m$ and the acceleration $\vec a$:

$$
\vec F_{net} = m\vec a
$$

**Add the forces one direction at a time.** Perpendicular directions don't affect each other, so each can be solved alone:

- **Vertical:** $19.6 - 19.6 = 0$ N, so the box doesn't move up or down.
- **Horizontal:** only the 10 N push acts, so $a = 10 / 2 = 5$ m/s² to the right.

A net force of zero means the velocity stays constant. The body is either at rest or moving in a straight line at a steady speed.

### 3. Weight and normal force

Weight is the pull of gravity on the box. With $g \approx 9.8$ m/s² near the Earth's surface:

$$
W = mg = 2 \times 9.8 = 19.6 \text{ N}
$$

The normal force $N$ is the floor pushing back. The box presses the floor very slightly out of shape, and the floor resists. "Normal" means perpendicular, because this force always points at a right angle to the surface.

**Find the normal force from the balance, not from the weight.** The floor pushes only as hard as it needs to stop the box from sinking in. Here nothing else acts vertically, so $N = mg$. If someone also presses down on the box with 5 N, the vertical forces must still add up to zero:

$$
N = mg + 5 = 24.6 \text{ N}
$$

The weight is still 19.6 N, but the normal force has grown.
