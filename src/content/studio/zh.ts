import type { StudioCopy } from "./types";

export const zh: StudioCopy = {
  metaTitle: "机械3D动画工作室",
  metaDescription: "Brifion 制作展示机器工作原理的3D剖面动画，以及安全培训视频、产品讲解、广告和短片。欢迎观看我们的原创作品。",
  ui: { skip: "跳到正文", language: "选择语言", play: "播放{title}，时长{duration}", chat: "WhatsApp 联系", email: "发送邮件", consult: "联系我们", footer: "为制造商和机械企业制作3D动画。", mainSite: "主网站（印尼语）" },
  hero: { eyebrow: "动画工作室", title: "难以解释的内容，", accent: "用动画讲清楚。", intro: "我们为企业制作动画视频：机器3D剖面、安全培训、广告和短片。请以本页作品来评判我们。", cta: "洽谈视频需求", watch: "观看作品", reel: "Brifion 八部动画短片的无声预览", reelPlay: "播放预览", reelPause: "暂停预览" },
  machines: {
    eyebrow: "3D机械剖面", title: "从内部看清机器如何运转", intro: "适合需要向买家、操作人员或展会观众讲解设备的制造商。我们承接来自英国、美国、印度尼西亚及其他国家的项目。",
    process: "工艺设备", marine: "船舶与海洋工程",
    note: "以上均为 Brifion 的概念影片，并非客户项目。搅拌机和泵为通用示意，不代表特定型号。影片由代码制作并有 AI 协助，部分使用 AI 旁白。视频语言为英语。",
    items: {
      "z-blade-mixer": { title: "双臂Z形桨叶捏合机", synopsis: "有些物料太稠，无法搅动。两片桨叶以不同速度转动，将物料拉伸并折叠。", alt: "捏合机剖面，两片红色桨叶正在折叠白色和红色物料。" },
      "rotor-stator-mixer": { title: "转子定子混合机", synopsis: "液体被吸上来，向外甩出，在环形槽口处被切碎。大液滴进去，小液滴出来。", alt: "混合头在带槽圆环内旋转，周围是黄色液滴。" },
      "piston-pump": { title: "气动活塞泵", synopsis: "物料太稠，倒不出来。空气推动大活塞，两个小球充当阀门，往返两个行程的出料量相同。", alt: "活塞泵剖面，两个钢球充当阀门。" },
      "steam-engine": { title: "船用三胀式蒸汽机", synopsis: "同一股蒸汽使用三次，带动一根螺旋桨轴。", alt: "船用蒸汽机气缸剖面，可见活塞和阀门。" },
      submarine: { title: "潜艇如何下潜和上浮", synopsis: "两层艇壳之间是空舱。放出空气，潜艇下沉；压入空气，潜艇上浮。", alt: "水下纵向剖开的潜艇，可见内部舱室。" },
      lighthouse: { title: "一盏小灯如何变成灯塔的闪光", synopsis: "灯从不闪烁。跟随光线穿过菲涅耳透镜，看下落的重物如何带动一切。", alt: "带动灯塔透镜旋转的黄铜齿轮。" },
      "ship-steering": { title: "舵轮如何带动船舵", synopsis: "跟着绳索走：从舵轮绕过卷筒，穿过甲板，直到大帆船的船舵。", alt: "木船船尾剖面，可见绳索和舵柄。" },
    },
  },
  films: {
    eyebrow: "短片", title: "八部原创短片，完整呈现", intro: "每部短片都超过一分钟，拥有各自的故事、角色、音乐和音效。",
    method: "影片中的每个画面都由代码绘制，代码在 AI 协助下编写，未使用图像或视频生成模型。创作方向和最终成果由人决定和确认。", methodLink: "在《ALL CAPS》中观看制作过程",
    items: {
      gong: { synopsis: "大公羊用头撞来表达喜爱。它的小朋友在寻找足够结实、能承受撞击的东西。", alt: "茶园里，长着大角的公羊面对手持铜锣的女孩。" },
      "wrong-poncho": { synopsis: "雨夜，两辆摩托车，两件一模一样的红雨披。两个孩子坐到了别人爸爸的身后。", alt: "雨夜的城市里，戴头盔的父亲骑摩托车载着孩子。" },
      "big-breath": { synopsis: "小宝宝摔倒后深吸一口气，整个房间都被吸了过去。姐姐必须把他逗笑。", alt: "两姐弟坐在客厅地毯上，周围是玩具。" },
      "everyone-stands-still": { synopsis: "拉拉拄着拐杖，追不上朋友的火车。她在铁轨旁，一块木板一块木板地画下行走的自己。", alt: "草地上，穿红外套、拄拐杖的女孩拿着锤子。" },
      "last-delivery-east": { synopsis: "邮递员和村里的狗多年来一直是对头，直到最后一封信寄往那只狗的家。", alt: "雪天里，穿蓝色制服的邮递员和栅栏后的狗。" },
      forte: { synopsis: "因为楼上的钢琴声，他敲了九年天花板。一天晚上七点，没有声音了。", alt: "穿睡衣的男子微笑着把扫帚举向天花板，周围是音符。" },
      "wolf-side": { synopsis: "男孩两次谎称狼来了。第三次狼真的来了，却没有人来。", alt: "男孩在草地栅栏旁大喊狼来了。" },
      "no-dog-has-ever-died": { synopsis: "她为失明的丈夫讲述电影，在她的版本里，从来没有人死去。", alt: "夜里坐在沙发上的老夫妇，面前睡着一只狗。" },
    },
  },
  explainers: {
    eyebrow: "讲解视频", title: "数据、科学和流程也能讲清楚", intro: "同样的方法也适用于您的产品、数据或工作流程。",
    science: { title: "Ask for a Friend", synopsis: "二十剂疫苗，一百个陌生人，没人知道谁认识谁。该给谁？一部关于友谊悖论的短片。", alt: "夜晚提着灯笼的人群，由光线相连。" },
    clips: {
      "cara-kerja-drone": { title: "无人机如何工作", note: "机械讲解，印尼语", alt: "红色无人机飞越稻田的像素动画。" },
      "how-a-watch-keeps-time": { title: "怀表内部", note: "齿轮机构剖面", alt: "怀表内部齿轮的像素动画。" },
      "buffett-snowball": { title: "巴菲特的雪球", note: "把数字变成故事", alt: "装满钞票和工厂的雪球像素动画。" },
      "oyen-popcorn": { title: "Oyen: Popcorn", note: "社交媒体角色", alt: "爆米花机里的橘猫像素动画。" },
    },
  },
  cinematic: {
    title: "适合片头和营销活动的电影风格", intro: "适合品牌需要营造氛围、而非讲解的时候。预览无声音。",
    clips: {
      "black-hole": { title: "坠入黑洞", alt: "宇航员漂浮在发光的黑洞前。" },
      "hurricane-galaxy": { title: "形如星系的风暴", alt: "从上方俯瞰蓝色海面上的白色螺旋风暴。" },
      "everything-is-connected": { title: "万物相连", alt: "日落时分，地下发光的树根。" },
    },
  },
  services: {
    eyebrow: "服务", title: "我们可以为您制作的视频",
    items: [
      { title: "机器剖面与产品讲解", body: "展示产品内部及其工作方式，包括摄像机拍不到的部分。", points: ["带部件标注的剖面", "用于销售会谈、展会和网站", "文字与旁白可选英语或印尼语"] },
      { title: "安全培训与操作规程视频", body: "向新员工、访客和承包商讲解厂区规定、防护装备和疏散路线。", points: ["脚本依据贵公司的规程", "内容由贵公司安全团队审核批准", "文字与旁白可选英语或印尼语"] },
      { title: "广告与竖屏内容", body: "适用于 Reels、TikTok 和 Shorts 的短视频，从第一秒就切入重点。", points: ["9:16、1:1 或 16:9", "为品牌打造专属角色", "音乐与音效"] },
      { title: "品牌短片", body: "一到两分钟的故事，用于营销活动、产品发布或企业介绍。", points: ["原创故事与角色", "制作前确认分镜", "交付全高清 MP4"] },
    ],
  },
  steps: {
    eyebrow: "合作流程", title: "先由您确认故事，我们再开始绘制",
    items: [
      { title: "需求沟通", body: "共同确定目标、观众、时长和播放场合。" },
      { title: "脚本与分镜", body: "制作开始前，由您检查文字和画面顺序。" },
      { title: "分阶段制作", body: "您先看到初步片段，随后我们完成整部视频。" },
      { title: "修改与交付", body: "按约定修改，并交付可直接发布的最终文件。" },
    ],
  },
  closing: { title: "有机器、流程或故事需要讲清楚吗？", body: "请发来简短说明。范围、时间和费用会在制作前确定。" },
  waMessage: "您好 Brifion,我看了你们动画工作室的页面，想洽谈为我们公司制作视频。",
};
