---
title: Reparametrization trick
date: 2023-05-29
tags:
  - probability
  - machine-learning
description: How to differentiate an expectation with respect to the parameters of the distribution, for continuous distributions and, with the Gumbel-Max trick, for discrete ones.
---

**Example:** consider $Z\sim\mathcal{N}(\mu,\sigma^2)$, denote by $\phi=(\mu,\sigma)$ the parameters and assume we want to compute the gradient $\nabla_\phi \mathbb{E}_\phi[f(Z)]$ for a nice real function $f$. The problem is that the probability distribution used for the average depends on the parameters $\phi$ but this is simply solved as follows:

$$
\begin{align*}
\nabla_\phi \mathbb{E}_\phi[f(Z)] &= \nabla_\phi \mathbb{E}[f(\mu+\sigma N)]=(\mathbb{E}\left[ f'(\mu+\sigma N)\right],\mathbb{E}\left[ Nf'(\mu+\sigma N)\right]),
\end{align*}
$$

where $N\sim \mathcal{N}(0,1)$.

This method can be extended for a wide range of **continuous distributions**:

> [!info] Continuous distributions
> To compute the gradient $\nabla_\phi \mathbb{E}_{p_\phi(z)}[f(z)]$, we find a **standardization function** $S_\phi(z)$ that when applied to a sample from $p_\phi(z)$ removes its dependence on the parameters of the distribution: $S_\phi(z) =\epsilon \sim p(\epsilon)$ so that we get $\mathbb{E}_{p_\phi(z)}[f(z)]=\mathbb{E}_{p(\epsilon)}[f(S^{-1}_\phi(\epsilon))]$ and then
>
> $$
> \begin{align*}
> \nabla_\phi \mathbb{E}_{p_\phi(z)}[f(z)]=\nabla_\phi \mathbb{E}_{p(\epsilon)}[f(S^{-1}_\phi(\epsilon))]=\mathbb{E}_{p(\epsilon)}\left[\nabla_z f(S^{-1}_\phi(\epsilon))\nabla_\phi S^{-1}_\phi(\epsilon) \right].
> \end{align*}
> $$

Note that the standard inversion method based upon the property that $F^{-1}(U)$ has distribution function $F$ if $U$ is uniformly distributed on $[0,1]$ can be used as a standardization function (more details: [Random variate generation in one line of code](https://www.informs-sim.org/wsc96papers/035.pdf) by Luc Devroye).

> [!info] Discrete distributions
> For a **discrete distribution** $\pi=(\pi_1,\dots, \pi_K)$, we can use the [[gumbel-max-trick|Gumbel-Max trick]] with i.i.d. Gumbel r.v. $G_1,\dots, G_K$ so that $\arg\max_k \{ \ln\pi_k +G_k\}$ is distributed according to $\pi$. There is still one problem remaining with the $\arg\max$ function which cannot be differentiated.
> The solution is to approximate the one-hot encoding of the $\arg\max$ by the softmax function to get the following standardization function:
>
> $$
> \begin{align*}
> z=\text{one\_hot}\arg\max_k (x_1,\dots, x_K) \approx \left( \frac{e^{x_1/\tau}}{\sum_\ell e^{x_\ell/\tau}}, \dots , \frac{e^{x_K/\tau}}{\sum_\ell e^{x_\ell/\tau}}\right),
> \end{align*}
> $$
>
> where $x_i = \ln\pi_i +G_i$ for all $i=1,\dots,K$, when $\tau\to 0$.

## References

- [Random variate generation in one line of code](https://www.informs-sim.org/wsc96papers/035.pdf)
- [Implicit Reparameterization Gradients](https://arxiv.org/pdf/1805.08498.pdf)
