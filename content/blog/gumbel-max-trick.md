---
title: Gumbel-Max trick
date: 2023-05-25
tags:
  - probability
  - machine-learning
description: How to sample from a softmax distribution by adding independent Gumbel noise and taking the argmax, with a proof using exponential random variables.
---

> [!info] Gumbel-Max trick
> Given real numbers $(\phi_1,\dots, \phi_K)$, for independent Gumbel random variables $G_1,\dots, G_K$, we have
>
> $$
> \begin{align*}
> \mathbb{P}(\arg\max_k \{ \phi_k +G_k\} =i) &= \frac{e^{\phi_i}}{\sum_{k=1}^K e^{\phi_k}}\text{ and }\\
> \mathbb{E}[\max_k \{ \phi_k +G_k\}] &= \ln\left(\sum_k e^{\phi_k}\right) + \gamma,
> \end{align*}
> $$
>
> where $\gamma \approx 0.577$ is Euler's constant, the mean of the standard Gumbel distribution.

Here we consider the [standard Gumbel distribution](https://en.wikipedia.org/wiki/Gumbel_distribution) with cumulative distribution function: $F(x) = e^{-e^{-x}}$. Note that if $X$ is an exponential random variable (with mean 1), then $-\ln(X)$ is a Gumbel random variable as seen from:

$$
\begin{align*}
\mathbb{P}(X>t)  =e^{-t}&\text{ so that, } \mathbb{P}(-\ln(X)< t) = \mathbb{P}(X >e^{-t}) = e^{-e^{-t}}.
\end{align*}
$$

> [!success] Proof
> Hence we see that $\phi_k+G_k \stackrel{d}{=} \phi_k -\ln X_k = -\ln \frac{X_k}{e^{\phi_k}}$ and we have:
>
> $$
> \begin{align*}
> \mathbb{P}(\frac{X_k}{e^{\phi_k}}>t) = \mathbb{P}\left(X_k>te^{\phi_k}\right) = e^{-e^{\phi_k}t},
> \end{align*}
> $$
>
> so that $Y_k = \frac{X_k}{e^{\phi_k}}$ is an exponential random variable with rate $e^{\phi_k}$. Now we have
>
> $$
> \begin{align*}
> \max_k \{ \phi_k +G_k\}= -\ln \min_k Y_k, \text{ and }\arg\max_k \{ \phi_k +G_k\} =\arg\min_k Y_k
> \end{align*}
> $$
>
> and the result follows from this simple result proved below for exponential random variables.

> [!info] Minimum of exponential random variables
> Given $K$ independent exponential random variables $T_k$ with rate $\lambda_k$, the random variables $\min_k T_k$ and $\arg\min_k T_k$ are independent with distribution:
>
> $$
> \begin{align*}
> \mathbb{P}\left(\min_k T_k >u,\:\arg\min_k T_k =i \right) = \exp\left(-u\sum_k\lambda_k\right)\frac{\lambda_i}{\lambda_1+\dots+\lambda_K}.
> \end{align*}
> $$

> [!success] Proof
> This follows from:
>
> $$
> \begin{align*}
> \mathbb{P}\left(\min_k T_k >u,\:\arg\min_k T_k =i \right) &= \mathbb{P}\left(\forall k\neq i,\:T_k> T_i>u \right)\\
> & = \int_u^\infty \prod_{k\neq i}e^{-\lambda_k t_i}\lambda_ie^{-\lambda_i t_i}dt_i\\
> & = \lambda_i \int_u^\infty e^{-t \sum_k \lambda_k}dt\\
> & = \frac{\lambda_i}{\sum_k \lambda_k}\exp\left(-u\sum_k\lambda_k\right).
> \end{align*}
> $$
