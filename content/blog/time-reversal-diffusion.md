---
title: Time reversal for diffusion (in discrete time)
date: 2023-04-17
tags:
  - probability
  - diffusion
description: A short derivation, in discrete time, of the drift of a time-reversed diffusion, where the score of the density appears.
---

**Model:** discrete time (Markovian) diffusion, with $\epsilon_t\sim \mathcal{N}(0,1)$:

$$
\begin{align*}
X_{t+dt} = X_t + b(t,X_t)dt + \sigma\epsilon_t \sqrt{dt}
\end{align*}
$$

> [!info] Reversed process
> The **reversed process** $Y_t = X_{1-t}$ is still a diffusion satisfying the SDE:
>
> $$
> \begin{align*}
> Y_{t+dt} = Y_t + \hat{b}(t,Y_t)dt +\sigma\hat{\epsilon}_t \sqrt{dt},
> \end{align*}
> $$
>
> with $\hat{b}(1-t, x) = \sigma^2\frac{p'_t(x)}{p_t(x)}-b(t,x)$, where $p_t(x)$ is the density for the distribution of $X_t$.

> [!success] Proof
> For a test function $f$, we compute
>
> $$
> \begin{align*}
> \left(X_{t} - X_{t-dt}\right)f(X_t) &= \left(X_{t} - X_{t-dt}\right)\left(f(X_{t}) - f(X_{t-dt})\right)\\
> &\quad +\left(X_{t} - X_{t-dt}\right)f(X_{t-dt})
> \end{align*}
> $$
>
> We have
>
> $$
> \begin{align*}
> \mathbb{E}\left[\left(X_{t} - X_{t-dt}\right)f(X_{t-dt})\right] &= \mathbb{E}\left[b(t-dt,X_{t-dt})f(X_{t-dt})\right]dt\\
> &=\mathbb{E}\left[b(t,X_t)f(X_t)\right]dt +o(dt)
> \end{align*}
> $$
>
> and
>
> $$
> \begin{align*}
> \mathbb{E}\left[\left(X_{t} - X_{t-dt}\right)\left(f(X_{t}) - f(X_{t-dt})\right)\right] &= \mathbb{E}\left[\left(X_{t} - X_{t-dt}\right)^2f'(X_t)\right]\\
> &\quad + O(dt^{3/2})\\
> &= \sigma^2\mathbb{E}\left[f'(X_t)\right]dt+ O(dt^{3/2})
> \end{align*}
> $$
>
> Hence we get
>
> $$
> \begin{align*}
> \mathbb{E}\left[\left(X_{t} - X_{t-dt}\right)f(X_t)\right] &= \mathbb{E}\left[b(t,X_t)f(X_t)\right]dt\\
> &\quad +\sigma^2\mathbb{E}\left[f'(X_t)\right]dt+o(dt),
> \end{align*}
> $$
>
> and
>
> $$
> \begin{align*}
> \mathbb{E}\left[\left(X_{t} - X_{t-dt}\right)f(X_t)\right] &= \mathbb{E}\left[\left( Y_{1-t}-Y_{1-t+dt}\right)f(Y_{1-t})\right]\\
> &=\mathbb{E}\left[-\hat{b}(1-t, Y_{1-t})f(Y_{1-t})\right]dt
> \end{align*}
> $$
>
> Now we use integration by parts:
>
> $$
> \begin{align*}
> \mathbb{E}\left[ f'(X_t)\right] = \int f'(x)p_t(x)dx = -\int f(x) p'_t(x) dx
> \end{align*}
> $$
>
> Hence we get:
>
> $$
> \begin{align*}
> \mathbb{E}\left[b(t,X_t)f(X_t)\right]+\mathbb{E}\left[\hat{b}(1-t, Y_{1-t})f(Y_{1-t})\right]&= \sigma^2\int f(x) p'_t(x) dx
> \end{align*}
> $$
>
> Since $Y_{1-t}= X_t$, we proved
>
> $$
> \begin{align*}
> \left(b(t,x)+\hat{b}(1-t, x)\right)p_t(x) = \sigma^2 p'_t(x).
> \end{align*}
> $$

Note that this also works in a non-Markovian setting, see:

- [Time reversal on Wiener space](https://link.springer.com/chapter/10.1007/BFb0080212) by H. Föllmer

Another application of discrete Ito calculus: [The Black-Scholes equation](https://terrytao.wordpress.com/2008/07/01/the-black-scholes-equation/) by Terence Tao.
