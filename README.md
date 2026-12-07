# PAUA-Net · AAAI-27

**PAUA-Net: A Prototype-Anchored and Uncertainty-Aware Network for Low-Overlap Point Cloud Registration**

PAUA-Net：面向低重叠点云配准的原型锚定与不确定性感知网络

Official project repository for our paper accepted to **AAAI-27, Main Technical Track**.
本仓库为 PAUA-Net（AAAI-27）论文的官方项目仓库。

**Authors:** Yuwen Bu*, Dongbo Yu*, Chenglin Ye, Yidan Huang, Jun Xiao†, Ying Wang.

\* Equal contribution. † Corresponding author: xiaojun@ucas.ac.cn.

[Paper & reviews](https://openreview.net/forum?id=E7fGqtLHtz) · [中英文图文资料](PAUA-Net_bilingual_brief.pdf)

[Project webpage](https://ginkgobilobalx.github.io/PAUA-Net/)

![PAUA-Net architecture](en-fig2.png)

![PAUA-Net 中文框架图](zh-fig2.png)

## Code — Coming soon

We are organizing the implementation, configurations, and pretrained models for release. This repository currently contains the project webpage and paper visual materials.

代码、配置及预训练模型正在整理，完成后将发布；当前先提供论文信息与图文资料。

## Results

| Dataset | Registration recall |
| --- | ---: |
| 3DMatch | 95.7% |
| 3DLoMatch | 80.6% |
| KITTI | 99.8% |

## Materials

- `index.html`: bilingual project webpage (English followed by Chinese)
- `en-*`, `zh-*`: five figures and six tables in PNG and PDF
- `paper-info.json`: bilingual titles, abstracts, captions and numeric results
- `PAUA-Net_bilingual_brief.pdf`: portable bilingual presentation

Chinese figures translate the original annotations; point-cloud examples and reported results are preserved. U-Score is a second-order proxy for geometric support reliability, not a direct estimate of pose-parameter covariance.

## Rights

Paper figures and tables remain subject to their original copyright and applicable publication terms. No software license is granted by this materials-only release.
