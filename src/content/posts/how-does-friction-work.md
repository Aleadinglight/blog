---
title: 'How does friction work?'
description: 'Friction grows with your push up to a limit. Past that limit the object slides, and friction becomes weaker.'
pubDate: '2026-12-31'
tags: ['physics']
---

Try to push a heavy box across the floor. At first it doesn't move. You push harder, and suddenly it slides. After that, it is easier to keep it moving. Friction is the reason for all three steps.

![Graph of friction against push. Static friction grows with the push until it reaches a maximum. Then the box slides, and friction drops to a lower, steady value.](../../data/friction-vs-push.svg)

| | What the box does | What friction does |
|---|---|---|
| **1. Static friction** | stays still | grows to match your push |
| **2. Maximum static friction** | is about to slide | reaches its limit |
| **3. Kinetic friction** | slides | stays at a lower value |

## What happens as you push harder

Friction is a force between two surfaces that touch. It always acts against sliding. Even smooth surfaces are rough up close, so they hold on to each other at many tiny points.

Two things decide how strong friction can be:

- **How hard the surfaces press together.** This is the normal force, explained in [What is a force?](/blog/posts/what-is-a-force/). A heavier box presses harder on the floor, so there is more friction.
- **What the surfaces are made of.** Rubber on concrete holds well. Ice holds badly. This is described by a number called the coefficient of friction, written $\mu$.

### 1. Static friction

Static friction acts when the box is not moving. "Static" means still.

It matches your push. If you push gently, friction pushes back gently. If you push harder, friction pushes back harder. The two forces cancel, so the box stays still. If you don't push, there is no friction.

### 2. Maximum static friction

Static friction can't grow forever. The tiny points where the surfaces touch can only hold so much. If you push harder than that, they give way and the box starts to slide.

This limit is the maximum static friction. It depends on the normal force $N$ and the coefficient of static friction $\mu_s$:

$$
f_{s,max} = \mu_s N
$$

### 3. Kinetic friction

Kinetic friction acts when the box is already sliding. "Kinetic" means moving.

It pushes against the movement, but it can't hold the box in place. It is usually weaker than the maximum static friction, because moving surfaces have less time to hold on to each other. That is why a box is harder to start than to keep moving.

Pushing harder doesn't change kinetic friction. It depends only on the normal force $N$ and the coefficient of kinetic friction $\mu_k$:

$$
f_k = \mu_k N
$$

## An example with numbers

A 2 kg box is on a flat floor. Let's say $\mu_s = 0.5$ and $\mu_k = 0.3$. You push it with 10 N. Does it move, and how fast does it speed up?

1. **Find the normal force.** The floor holds up the weight of the box: $N = mg = 2 \times 9.8 = 19.6$ N.
2. **Find the limit.** The maximum static friction is $\mu_s N = 0.5 \times 19.6 = 9.8$ N. Your push of 10 N is larger, so the box slides.
3. **Find the friction while it slides.** Kinetic friction is $\mu_k N = 0.3 \times 19.6 \approx 5.9$ N.
4. **Find the acceleration.** The force left over is $10 - 5.9 = 4.1$ N. Divide it by the mass: $a = 4.1 / 2 \approx 2.1$ m/s².

If you push with only 4 N, you are below the limit. Static friction is then also 4 N, and the box stays still.
