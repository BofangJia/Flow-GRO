<div align="center">

# Flow-GRO: A Conditioned-Source Action Head for Flow-Matching Vision-Language-Action Models

Bofang Jia<sup>1</sup>, Kai Tang<sup>2</sup>, Yingqi Zheng<sup>1</sup>, Wei Xiao<sup>3</sup>, Haichao Liu<sup>1</sup>,
Zhenyu Wu<sup>4</sup>, Xinyang Song<sup>1</sup>, Yuquan Xue<sup>1</sup>, Ziwei Wang<sup>1✉</sup>

<sup>1</sup>Nanyang Technological University, <sup>2</sup>Peking University, <sup>3</sup>Fudan University,
<sup>4</sup>Beijing University of Posts and Telecommunications

<sup>✉</sup>Corresponding Author

[![Paper](https://img.shields.io/badge/Paper-PDF-b31b1b)](website/static/paper/Flow-GRO.pdf)
[![Project Page](https://img.shields.io/badge/Project-Page-2f6feb)](https://bofangjia.github.io/Flow-GRO/)

</div>

## News

- **[2026-12]** The project page is online. The code is coming soon.

## Overview

We introduce **Flow-GRO**, a conditioned-source action head for flow-based Vision-Language-Action policies that
**compares paired candidate starts through their terminal actions** and updates the predicted source mean with
group-relative weights.

The pipeline has three parts: (1) a **source branch** predicts a context-dependent source distribution from multi-layer
VLM features and robot state, while an action-conditioning branch provides multimodal condition tokens throughout
source-to-action generation, (2) **linear path-state matching** jointly trains the conditional source distribution and
the source-to-action process, and (3) **Group-Relative Optimization (GRO)** forms paired candidates around the
predicted source mean, compares their terminal actions with the expert action, and converts the relative errors into
group-relative weights for a source-mean update. Candidate groups are used only during training, whereas inference
follows a single deterministic source-to-action path.

Flow-GRO reaches the highest reported LIBERO four-suite average of **99.2%** with a 0.5B language backbone, and
**64.2%** average success on four real-world tasks against 38.3% for the strongest baseline.

<p align="center">
  <a href="https://bofangjia.github.io/Flow-GRO/"><img src="website/static/images/teaser.png" alt="Standard flow matching starts from a fixed Gaussian source, while Flow-GRO places the source by the condition and compares candidate starts by their terminal actions." width="80%"></a>
</p>

## Code

The training and evaluation code will be released in this repository.

## Links

| Resource | Link |
|---|---|
| Paper | [PDF](website/static/paper/Flow-GRO.pdf) |
| Project page | [bofangjia.github.io/Flow-GRO](https://bofangjia.github.io/Flow-GRO/) |

## Citation

If you find Flow-GRO useful for your research, please cite our paper:

```bibtex
@article{flowgro2026,
  title   = {Flow-GRO: A Conditioned-Source Action Head for Flow-Matching
             Vision-Language-Action Models},
  author  = {Jia, Bofang and Tang, Kai and Zheng, Yingqi and Xiao, Wei and
             Liu, Haichao and Wu, Zhenyu and Song, Xinyang and Xue, Yuquan and
             Wang, Ziwei},
  journal = {Venue},
  year    = {2026}
}
```
