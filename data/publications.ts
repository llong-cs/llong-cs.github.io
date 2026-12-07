export interface Publication {
  venue: string;
  title: string;
  authors: string;
  link: string;
}

export const publications: Publication[] = [
  {
    venue: "Preprint",
    title: "Ego Guidance: Enhancing Robot Policy Learning with Action-Free Human Egocentric Videos",
    authors: "<span class='italic font-bold'>Lin Long*</span>, Tianren Ma*, Zhong Chu*, Di Wu*, Maosong Cao, Junbo Zhao, Shanghang Zhang",
    link: "https://llong-cs.github.io/EgoGuidance/"
  },
  {
    venue: "NeurIPS 2026",
    title: "dRAE: Representation Autoencoder with Hyper-Spherical Codes",
    authors: "Tianren Ma, <span class='italic font-bold'>Lin Long</span>, Chuyan Chen, Mu Zhang, Junbo Zhao, Tong Zhang, Qixiang Ye",
    link: "https://arxiv.org/abs/2607.22148"
  },
  {
    venue: "ICLR 2026",
    title: "Understanding Language Prior of LVLMs by Contrasting Chain-of-Embedding",
    authors: "<span class='italic font-bold'>Lin Long*</span>, Changdae Oh*, Seongheon Park, Sharon Li",
    link: "https://arxiv.org/abs/2509.23050"
  },
  {
    venue: "ICLR 2026",
    title: "Seeing, Listening, Remembering, and Reasoning: A Multimodal Agent with Long-Term Memory",
    authors: "<span class='italic font-bold'>Lin Long*</span>, Yichen He*, Wentao Ye, Yiyuan Pan, Yuan Lin, Hang Li, Junbo Zhao, Wei Li",
    link: "https://arxiv.org/abs/2508.09736"
  },
  {
    venue: "ICLR 2025",
    title: "Bridging the Semantic Gap Between Text and Table: A Case Study on NL2SQL",
    authors: "<span class='italic font-bold'>Lin Long*</span>, Xijun Gu*, Xinjie Sun, Wentao Ye, Haobo Wang, Sai Wu, Gang Chen, Junbo Zhao",
    link: "https://openreview.net/forum?id=qmsX2R19p9"
  },
  {
    venue: "ACL 2024 Findings",
    title: "On LLMs-Driven Synthetic Data Generation, Curation and Evaluation: A Survey",
    authors: "<span class='italic font-bold'>Lin Long</span>, Rui Wang, Ruixuan Xiao, Junbo Zhao, Xiao Ding, Gang Chen, Haobo Wang",
    link: "https://aclanthology.org/2024.findings-acl.658/"
  },
  {
    venue: "CVPR 2024",
    title: "Positive-Unlabeled Learning by Latent Group-Aware Meta Disambiguation",
    authors: "<span class='italic font-bold'>Lin Long*</span>, Haobo Wang*, Zhijie Jiang, Lei Feng, Chang Yao, Gang Chen, Junbo Zhao",
    link: "https://openaccess.thecvf.com/content/CVPR2024/papers/Long_Positive-Unlabeled_Learning_by_Latent_Group-Aware_Meta_Disambiguation_CVPR_2024_paper.pdf"
  }
];
