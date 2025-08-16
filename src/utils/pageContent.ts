// 页面内容管理模块 - 集中管理所有.page文件的内容

export interface PageContent {
  title: string;
  content: string;
}

// 所有页面内容的映射
export const pageContents: Record<string, PageContent> = {
  '/project/b309/b309.page': {
    title: 'B309实验室项目页面',
    content: `B309实验室项目页面

这是一个关于B309实验室的详细介绍页面。

实验室特色：
- 专注于人工智能和机器学习研究
- 拥有先进的实验设备和计算资源
- 与多家知名企业和研究机构合作

研究方向：
1. 深度学习算法优化
2. 计算机视觉应用
3. 自然语言处理
4. 机器人控制系统

如果您想了解更多信息，请访问我们的官方网站或联系实验室负责人。`
  },
  '/project/ai-research/ai-research.page': {
    title: 'AI研究项目页面',
    content: `AI研究项目页面

这里展示了我们实验室在人工智能领域的最新研究成果。

主要项目：
- 智能图像识别系统
- 自然语言理解模型
- 强化学习算法研究
- 多模态AI融合技术

技术栈：
- Python, TensorFlow, PyTorch
- CUDA, GPU集群
- 云计算平台
- 大数据处理框架`
  },
  '/about/team.page': {
    title: '团队介绍页面',
    content: `团队介绍页面

B309实验室拥有一支优秀的研发团队。

核心成员：
- 实验室主任：张教授（人工智能专家）
- 技术总监：李博士（机器学习专家）
- 高级研究员：王博士（计算机视觉专家）
- 博士后研究员：刘博士（自然语言处理专家）

团队优势：
- 平均年龄32岁，充满活力
- 博士学历占比80%以上
- 发表高水平论文100+篇
- 获得专利授权50+项`
  },
  '/about/history.page': {
    title: '实验室历史页面',
    content: `实验室历史页面

B309实验室成立于2015年，经过多年发展已成为国内知名的人工智能研究机构。

发展历程：
2015年 - 实验室成立，开始AI基础研究
2017年 - 获得国家重点研发计划支持
2019年 - 建立产学研合作基地
2021年 - 成为省级重点实验室
2023年 - 获得国家级科技进步奖

重要里程碑：
- 发表Nature/Science论文5篇
- 培养博士研究生50+名
- 技术成果转化产值超1亿元
- 与20+家企业建立合作关系`
  },
  '/research/papers.page': {
    title: '研究论文页面',
    content: `研究论文页面

这里列出了我们实验室发表的重要研究论文。

顶级期刊论文：
1. "Deep Learning for Computer Vision" - Nature, 2023
2. "Natural Language Processing Advances" - Science, 2022
3. "Reinforcement Learning in Robotics" - Nature, 2021

顶级会议论文：
1. "AI for Healthcare" - NeurIPS, 2023
2. "Machine Learning Optimization" - ICML, 2022
3. "Computer Vision Applications" - CVPR, 2021

论文统计：
- 总发表论文：150+篇
- 顶级期刊：20+篇
- 顶级会议：80+篇
- 被引用次数：5000+次`
  },
  '/research/patents.page': {
    title: '专利技术页面',
    content: `专利技术页面

我们实验室在技术创新方面取得了丰硕成果。

已授权专利：
1. "一种基于深度学习的图像识别方法" - 发明专利
2. "智能语音交互系统" - 发明专利
3. "机器人路径规划算法" - 发明专利
4. "多模态数据融合技术" - 发明专利

专利申请中：
1. "量子机器学习算法" - 发明专利
2. "边缘计算AI优化" - 发明专利
3. "联邦学习隐私保护" - 发明专利

专利价值：
- 技术转化率：60%以上
- 市场应用前景广阔
- 为企业创造显著价值`
  },
  '/contact.page': {
    title: '联系我们页面',
    content: `联系我们页面

欢迎与我们取得联系，我们期待与您合作。

联系方式：
- 地址：北京市海淀区中关村大街1号
- 电话：010-12345678
- 邮箱：contact@b309-lab.com
- 网址：www.b309-lab.com

办公时间：
- 周一至周五：9:00-18:00
- 周六：9:00-12:00
- 周日：休息

合作方式：
1. 技术咨询
2. 项目合作
3. 人才培养
4. 设备共享

我们欢迎各种形式的合作，共同推动人工智能技术的发展。`
  }
};

// 根据路径获取页面内容
export function getPageContent(path: string): PageContent | null {
  return pageContents[path] || null;
}

// 获取所有页面路径
export function getAllPagePaths(): string[] {
  return Object.keys(pageContents);
}
