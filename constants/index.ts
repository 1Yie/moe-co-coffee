const siteName = "Moe Co"

const uavList = [
    {
        "id": "menu",
        "name": "菜单",
        "link": "#menu",
    },
    {
        "id": "about",
        "name": "关于",
        "link": "#about",
    }
]

const homeTexts = [
    {
        title: "Moe Co Coffee\n\n萌可咖啡",
        description:
            "每一杯咖啡，都是时间与热情的凝结。\n" +
            "从精选的咖啡豆到手工烘焙，\n" +
            "每一口都带来独特的香气与回味。\n\n" +
            "欢迎来到我们的咖啡世界，\n" +
            "在这里，慢下来，感受生活的温度。"
    }
]

const titleImg = [
    "/images/1.png",
    "/images/1.png",
    "/images/1.png"
]

const bottomTexts = [
    {
        id: "left",
        content: "清晨第一口温暖\n夜晚最后一丝安慰"
    },
    {
        id: "right",
        content: "咖啡是生活的标点\n也是偷得浮生的片刻"
    }
]

const maskItems = [
    {img: "#img1", text: "#text1"},
    {img: "#img2", text: "#text2"},
    {img: "#img3", text: "#text3"},
]

const maskImgs = [
    "/images/1.png",
    "/images/2.png",
    "/images/1.png",
];

const maskTexts = [
    "浓缩咖啡（Espresso）\n\n一小杯浓郁的纯咖啡，\n香气浓厚，口感醇厚，\n每一口都唤醒味蕾。",
    "拿铁（Latte）\n\n顺滑奶香与浓缩咖啡完美融合，\n温暖舒适，带来轻柔的咖啡体验，\n适合慢慢品味。",
    "卡布奇诺（Cappuccino）\n\n浓缩咖啡、蒸奶与绵密奶泡的平衡之美，\n口感丰富，泡沫轻盈，\n享受优雅的咖啡时光。"
];

const menuItems = [
    {
        category: "咖啡（含奶）",
        items: [
            {name: "拿铁", price: "¥25"},
            {name: "卡布奇诺", price: "¥28"},
            {name: "摩卡", price: "¥30"},
            {name: "焦糖玛奇朵", price: "¥32"},
            {name: "香草拿铁", price: "¥30"},
            {name: "榛果拿铁", price: "¥30"},
            {name: "冰拿铁", price: "¥28"},
            {name: "冰摩卡", price: "¥32"},
            {name: "抹茶拿铁", price: "¥35"},
            {name: "巧克力拿铁", price: "¥33"},
            {name: "红豆拿铁", price: "¥35"},
            {name: "焦糖拿铁", price: "¥32"},
            {name: "香草冰拿铁", price: "¥30"},
            {name: "榛果冰拿铁", price: "¥30"},
            {name: "奶油摩卡", price: "¥35"},
        ],
    },
    {
        category: "咖啡（不含奶）",
        items: [
            {name: "美式", price: "¥20"},
            {name: "黑咖啡", price: "¥18"},
            {name: "长黑", price: "¥22"},
            {name: "冰美式", price: "¥22"},
            {name: "冷萃咖啡", price: "¥28"},
            {name: "爱尔兰咖啡", price: "¥35"},
            {name: "手冲单品", price: "¥38"},
            {name: "浓缩咖啡", price: "¥20"},
            {name: "美式双份", price: "¥28"},
            {name: "冷萃双份", price: "¥35"},
            {name: "耶加雪菲单品", price: "¥40"},
            {name: "哥伦比亚单品", price: "¥38"},
            {name: "肯尼亚单品", price: "¥42"},
            {name: "冰滴咖啡", price: "¥45"},
            {name: "手冲拼配", price: "¥50"},
        ],
    },
    {
        category: "甜点",
        items: [
            {name: "芝士蛋糕", price: "¥35"},
            {name: "巧克力蛋糕", price: "¥38"},
            {name: "红丝绒蛋糕", price: "¥40"},
            {name: "水果蛋糕", price: "¥42"},
            {name: "蓝莓松饼", price: "¥25"},
            {name: "提拉米苏", price: "¥45"},
            {name: "马卡龙（6个）", price: "¥50"},
            {name: "布朗尼", price: "¥28"},
            {name: "曲奇饼干", price: "¥20"},
            {name: "泡芙", price: "¥30"},
            {name: "巧克力慕斯", price: "¥38"},
            {name: "焦糖布丁", price: "¥35"},
            {name: "水果挞", price: "¥40"},
            {name: "红豆麻薯蛋糕", price: "¥35"},
            {name: "香草泡芙", price: "¥32"},
        ],
    },
    {
        category: "外带成品",
        items: [
            {name: "咖啡豆 250g", price: "¥120"},
            {name: "咖啡豆 500g", price: "¥220"},
            {name: "咖啡杯套装", price: "¥80"},
            {name: "手冲套装", price: "¥200"},
            {name: "便携咖啡壶", price: "¥180"},
            {name: "保温杯", price: "¥150"},
            {name: "咖啡滤纸（50片）", price: "¥25"},
            {name: "咖啡量勺", price: "¥15"},
            {name: "手冲壶盖套装", price: "¥60"},
            {name: "冷萃瓶", price: "¥180"},
            {name: "咖啡豆礼盒", price: "¥350"},
            {name: "咖啡手冲礼包", price: "¥400"},
            {name: "便携磨豆机", price: "¥250"},
            {name: "咖啡调味糖浆", price: "¥50"},
            {name: "咖啡保温套装", price: "¥300"},
        ],
    },
];

const openYear = "2022"
const openMonth = "6"
const staffCount = "12"
const address = "贵阳市南明区 XX 路 123 号"
const email = "info@moecoffee.cn"
const tel = "0851-12345678"

const aboutTitle = {
    title: "关于 Moe Co Coffee",
    description:
        "Moe Co Coffee（萌可咖啡）成立于 " + openYear + " 年，由几位咖啡爱好者创办。\n" +
        "我们致力于用手工烘焙与精心冲泡，让每一杯咖啡都有独特的香气和口感。\n" +
        "店内结合现代设计与舒适感，是放松或工作的理想空间，同时也提供每日新鲜手作甜点。\n" +
        "我们的团队虽然不大，但每个人都对咖啡与顾客体验充满热情，希望每一次到访都带走温暖的心情。\n" +
        "（并非真实存在，均为虚构。）"
}

const aboutTexts = [
    {title: "地点", value: address},
    {title: "团队人数", value: staffCount + " 位咖啡师与服务人员"},
    {title: "成立日期", value: openYear + " 年 " + openMonth + " 月"},
]

const aboutImg = [
    "/images/1.png",
    "/images/1.png",
    "/images/1.png",
]

const footer = {
    copyright: " © " + new Date().getFullYear() + " Moe Co Coffee. All rights reserved.",
    content: "地址：" + address + " · " + "电话：" + tel + " · " + "邮箱：" + email,
}

export {
    siteName,
    titleImg,
    homeTexts,
    bottomTexts,
    maskItems,
    maskImgs,
    maskTexts,
    menuItems,
    aboutTexts,
    aboutImg,
    aboutTitle,
    uavList,
    footer
}