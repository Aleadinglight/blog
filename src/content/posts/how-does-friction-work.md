---
title: 'How does friction work?'
description: 'Friction matches a push until it reaches a maximum, then the body slides and friction drops to a lower, steady value.'
pubDate: '2026-12-31'
tags: ['physics']
---

A light push on a heavy box does nothing. Push harder and at some point it starts to slide, and keeping it sliding then takes less effort. Friction explains all three stages. This post uses the 2 kg box from [What is a force?](/blog/posts/what-is-a-force/), where the floor pushes up with a normal force of $N = 19.6$ N. This time the floor has friction.

![Graph of friction force against push. Static friction rises equally with the push up to a maximum of 9.8 N. The box then slides, and kinetic friction stays at 5.9 N.](../../data/friction-vs-push.svg)

| | When it acts | Size |
|---|---|---|
| **1. Static friction** | the box is at rest | equal to the push, $f_s \le \mu_s N$ |
| **2. Maximum static friction** | the box is about to slide | $f_{s,max} = \mu_s N$ |
| **3. Kinetic friction** | the box is sliding | $f_k = \mu_k N$ |

## From rest to sliding

Friction acts along the surface and opposes sliding between the two bodies. Its limits are proportional to the normal force $N$, because pressing the surfaces together harder increases the real contact between them. The coefficients $\mu_s$ (static) and $\mu_k$ (kinetic) are measured numbers that depend on the two materials in contact. The example uses $\mu_s = 0.5$ and $\mu_k = 0.3$.

### 1. Static friction

Static friction keeps a resting body from starting to slide. It has no fixed size: it is as large as the push and points the opposite way, so the net force stays zero. If the push is 4 N, static friction is 4 N. With no push, it is zero.

**Find static friction from the push, not from the coefficient.** The formula $\mu_s N$ only gives the limit, so using it for a gentle push gives a value that is too large.

### 2. Maximum static friction

Even smooth surfaces are rough up close, and they hold on to each other at many tiny contact points. Those points can only hold so much. Push harder than that and they give way, so the body starts to slide. The most they can hold is the maximum static friction:

$$
f_{s,max} = \mu_s N = 0.5 \times 19.6 = 9.8 \text{ N}
$$

**Compare the push with this maximum to see if the body slides.** A push of 9 N is below it, so the box stays still. A push of 10 N is above it, so the box starts to slide.

### 3. Kinetic friction

Kinetic friction opposes the motion of a body that is already sliding. It works against the push but doesn't hold the body in place. Without a push, it slows the body to a stop. In this model its size doesn't depend on the push or the speed:

$$
f_k = \mu_k N = 0.3 \times 19.6 \approx 5.9 \text{ N}
$$

**Subtract kinetic friction from the push to get the net force.** Dividing that by the mass gives the acceleration. With the 10 N push:

$$
a = \frac{10 - 5.9}{2} \approx 2.1 \text{ m/s}^2
$$

Without friction, the same push gave 5 m/s². For most materials $\mu_k$ is smaller than $\mu_s$, which is why a box is easier to keep moving than to start.
