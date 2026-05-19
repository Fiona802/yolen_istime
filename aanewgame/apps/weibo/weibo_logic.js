// 1. 数据库：包含 Yolen 和 徐予安 的所有信息
const database = {
    "yolen": {
        name: "Yolen",
        avatar: "../../images/touxiang_wo_weibo.jpg",
        bio:"梦想是成为勇敢的人",
        follow: 12, fans: 48, likes: 1230,
        posts: [
            {
                id: "p1",
                time: "2021年8月2日 21:28",
                body: "姐姐，我很想你//<span class='at-user'>@Yolen</span>：南山下要宣了吗！！",
                stats: { repost: 0, comment: 2, like: 1 },
                repost: { 
                    user: "@徐予安yuan", 
                    content: "是时候了", 
                    time: "2021-1-6 16:28", 
                    stats: "🔁 59.3万 💬 34.2万 👍 74万" 
                },
                comments: [
                    {
                        user: "楚young",
                        avatar: "../../images/touxiang_chuyang_weibo_dahao.jpg",
                        body: "：我好想你",
                        time: "21-8-3 12:11",
                        subComments: [
                            { user: "Yolen", isAuthor: true, body: "：TT", time: "21-8-3 18:04" }
                        ]
                    }
                ]
            },
            {
                id: "p2",
                time: "2021年1月9日 15:11",
                body: "南山下要宣了吗！！",
                stats: { repost: 1, comment: 2, like: 4 },
                repost: { 
                    user: "@徐予安yuan", 
                    content: "是时候了", 
                    time: "2021-1-6 16:28", 
                    stats: "🔁 59.3万 💬 34.2万 👍 74万" 
                },
                comments: [
                    {
                        user: "楚young",
                        avatar: "../../images/touxiang_chuyang_weibo_dahao.jpg",
                        body: "：据说是圆姐自己写的本",
                        time: "21-1-6 16:49",
                        subComments: [
                            { user: "Yolen", isAuthor: true, body: "：我们圆姐就这么优秀", time: "21-1-6 17:02" }
                        ]
                    }
                ]
            },
            {
                id: "p3",
                time: "2020年10月17日 14:20",
                body: "如果未来像孟川川一样，那我也没那么恐惧未来了。",
                stats: { repost: 0, comment: 3, like: 2 },
                repost: { user: "", content: "抱歉，此微博已被作者删除。", time: "", stats: "" },
                comments: [
                    {
                        user: "楚young",
                        avatar: "../../images/touxiang_chuyang_weibo_dahao.jpg",
                        body: "：我很期待",
                        time: "20-10-17 15:39",
                        subComments: [
                            { user: "Yolen", isAuthor: true, body: "：我也是", time: "20-10-18 10:02" }
                        ]
                    },
                    {
                        user: "Yolen",
                        avatar: "../../images/touxiang_wo.jpg",
                        body: "：欸？姐咋删了",
                        time: "21-8-3 20:19",
                        subComments: []
                    }
                ]
            },
            {
                id: "p4",
                time: "2020年7月8日 16:01",
                body: "凯拉和格蕾一起在公园唱歌的时候我哭得好大声…",
                stats: { repost: 0, comment: 2, like: 3 },
                repost: { 
                    user: "@徐予安yuan", 
                    content: '<p>凯拉：</p><p>杀青之后很长一段时间，我都没有办法再听电影里的歌。每次听到的时候，我都会想起坐在录音室里的感觉。你一遍一遍地改着，鼓点、和声、一句别人根本不会注意到的气口，因为你知道有些东西只要偏掉一点点，最后表达出来的东西就会完全不一样。<p>可惜这个世界好像总是不在意这些。大家更在意怎么改才能让更多人喜欢。后来我慢慢觉得，你的痛苦不只是歌被别人拿走，而是你发现其他人根本不关心你到底想说什么。</p></p><p>我一直觉得你是一个很倔强的人，沉默但坚定。在所有人都告诉你这样改更好的时候，你会拒绝。或许你的坚持也会让你失去一些东西，但你还是坚持着。</p><p>其实拍戏的时候我经常会想，如果凯拉真的存在，她大概不会觉得出走是什么了不起的决定，她只是没有办法假装那些被修改后的东西依然属于自己。因为真正喜欢创作的人，最难忍受的不是失败，而是表达被篡改。</p><p>我很喜欢电影最后你离开的那场戏。你背着吉他走出去，没有回头，也没有哭。我觉得真正下定决心离开的人不会歇斯底里。人只有在还抱有期待的时候才会反复争辩。谢谢你陪我走过《雾中人》。谢谢你让我知道，原来有时候坚持一件事情，不是因为相信它一定会赢，而只是因为不想变成自己讨厌的大人。</p><p>我想以后很长时间里，我都会记得你坐在录音室灯光下面写歌的样子，也会记得你最后终于离开的背影。希望以后不管在哪里，你都还能继续写自己真正想写的歌。</p><p>——徐予安</p>', 
                    time: "2020-7-9 15:37", 
                    stats: "🔁 32.6万 💬 14.5万 👍 43.3万" 
                },
                comments: [
                    {
                        user: "楚young",
                        avatar: "../../images/touxiang_chuyang_weibo_dahao.jpg",
                        body: "：每首歌都好好听",
                        time: "20-7-8 17:32",
                        subComments: [
                            { user: "Yolen", isAuthor: true, body: "：每首歌都很适合你唱，要不要试试贝斯", time: "20-7-8 17:51" }
                        ]
                    }
                ]
            },
            {
                id: "p5",
                time: "2020年4月18日 14:51",
                body: "<p>好久没看到圆圆姐了，可恶的疫情打乱太多计划。</p><p>一开始上网课还挺好玩的，到现在已经很慌张了，不知道自己学了多少、记得多少。马上要恢复线下上课了，9月又要进入高三了。我真的没问题吗？</p><p>好害怕，不知道未来会是什么样。我一点都不想离开学校，虽然上学很痛苦，但是想到未知的未来就更痛苦了。</p>",
                stats: { repost: 0, comment: 2, like: 3 },
                comments: [
                    {
                        user: "楚young",
                        avatar: "../../images/touxiang_chuyang_weibo_dahao.jpg",
                        body: "：勇气是人类的赞歌",
                        time: "20-4-18 16:14",
                        subComments: [
                            { user: "Yolen", isAuthor: true, body: "：圆姐再分我一点勇敢吧", time: "20-4-18 16:25" }
                        ]
                    }
                ]
            },
            {
                id: "p5",
                time: "2018年12月31日 17:53",
                body: "梦想是成为勇敢的人！！",
                stats: { repost: 0, comment: 2, like: 3 },
                comments: [
                    {
                        user: "楚young",
                        avatar: "../../images/touxiang_chuyang_weibo_dahao.jpg",
                        body: "：+1+1",
                        time: "18-12-31 18:19",
                        subComments: [
                            { user: "Yolen", isAuthor: true, body: "：勇气是人类的赞歌！！", time: "18-12-31 18:27" }
                        ]
                    }
                ]
            },
            {
                id: "p6",
                time: "2020年7月8日 16:01",
                body: "陈昭教会我怎么面对喜欢的人和喜欢别人的自己。拧巴或许并不是我的错",
                stats: { repost: 0, comment: 1, like: 3 },
                repost: { 
                    user: "@徐予安yuan", 
                    content: '<p>昭昭：</p><p>拍《落日晴空》的时候，我一直觉得你不是一个会被喜欢的角色。至少不是那种很容易被喜欢的人。你似乎总是很别扭，不愿意承认自己难过，也不愿意表现自己在乎。有人说你像刺猬，我知道，你不是为了伤害谁才长出那些刺的，你只是太害怕被看穿了。</p><p>大家总觉得青春里的暗恋应该盛大又热烈，但事实上大部分时候都很沉默。视线相撞时先下意识躲开，课间操装作不经意地在人群里找来找去，经过ta的教室时慢慢放缓的脚步。很多人说你和宋允有一个人开口都不会是这个结局，可我觉得你们很像，用高傲自持掩饰害怕胆怯。如果答案不是自己期待的那个，一切还不如从没开始。</p><p>所以我真开心你决定往前走，让那个穿校服的人永远只留在回忆里。最后一场戏是你和宋允一起在走廊的栏杆上靠着看夕阳，远处的夕阳很漂亮，你们没有和彼此说任何话。夜幕完全降临后你们再也没有借口待在这里，于是你们就此分道扬镳。这其实不是你们最后一次见面，但这是你记忆中宋允最终的样子。</p><p>谢谢你让我演到你。很多时候我觉得不是我在理解你，而是你在提醒我，人其实可以不那么急着长大，也不用因为敏感和胆怯觉得羞耻。因为喜欢一个人本来就不是一件轻松的事情，而青春里那些说不出口的话，也不一定非要得到回应才算有意义。</p><p>愿你能成为自己想成为的样子。</p><p>——徐予安</p>', 
                    time: "2018-8-14 12:11", 
                    stats: "🔁 18.6万 💬 9.1万 👍 27.4万" 
                },
                comments: [
                    {
                        user: "漓川师附表白墙",
                        avatar: "../../images/touxiang_lichuanshifu.png",
                        body: "：求关注~",
                        time: "18-8-15 17:25",
                        subComments:[]
                    }
                ]
            },
            // 剩下的微博按此格式继续添加即可...
        ]
    },
    "chuyang":{
        name:"楚young",
        avatar:"../../images/touxiang_chuyang_weibo_dahao.jpg",
        bio:"all right.",
        follow: 134, fans: 55, likes: 3869,
        posts:[

            {
                id:"p1",
                time:"2019年8月31日 23：44",
                body:"祝我生日快乐!",
                images:["../../images/shengri.png"],
                stats:{ repost: 0, comment: 3, like:2 },
                comments:[
                    {
                        user: "moonlight",
                        avatar: "../../images/touxiang_chuyue_weibo.jpg",
                        body: "：也祝我生日快乐！",
                        time: "19-9-1 00:01",
                        subComments: [
                            { user: "楚young", isAuthor: true, body: "：祝这位准高一小朋友生日快乐！", time: "19-9-1 00:03" }
                        ]
                    },
                    {
                        user: "Yolen",
                        avatar: "../../images/touxiang_wo_weibo.jpg",
                        body: "：祝你们俩都生日快乐！哈哈哈原来月亮比我们低一级是因为晚了几分钟出生啊！",
                        time: "19-9-1 00:12",
                        subComments: [
                            { user: "moonlight",  body: "：对啊！！其实只差一点点但是我姐老喊我小朋友！", time: "19-9-1 00:19" }
                        ]
                    }
                ]
            }
        ]
    },

    "xuyuan": {
        name: "徐予安yuan",
        avatar: "../../images/touxiang_yuan_dahao.jpg",
        bio:"梦想是成为戛纳影后",
        follow: 142, fans: "982.2万", likes: "5820万+",
        posts: [

            {
                id: "p1",
                time: "2021年1月3日 16:28",
                body: "是时候了",
                stats: { repost: "59.3万", comment: "34.2万", like: "74万"},
                comments: []
            },
            {
                id: "p2",
                time: "2020年7月9日 15:47",
                body: '<p>凯拉：</p><p>杀青之后很长一段时间，我都没有办法再听电影里的歌。每次听到的时候，我都会想起坐在录音室里的感觉。你一遍一遍地改着，鼓点、和声、一句别人根本不会注意到的气口，因为你知道有些东西只要偏掉一点点，最后表达出来的东西就会完全不一样。<p>可惜这个世界好像总是不在意这些。大家更在意怎么改才能让更多人喜欢。后来我慢慢觉得，你的痛苦不只是歌被别人拿走，而是你发现其他人根本不关心你到底想说什么。</p></p><p>我一直觉得你是一个很倔强的人，沉默但坚定。在所有人都告诉你这样改更好的时候，你会拒绝。或许你的坚持也会让你失去一些东西，但你还是坚持着。</p><p>其实拍戏的时候我经常会想，如果凯拉真的存在，她大概不会觉得出走是什么了不起的决定，她只是没有办法假装那些被修改后的东西依然属于自己。因为真正喜欢创作的人，最难忍受的不是失败，而是表达被篡改。</p><p>我很喜欢电影最后你离开的那场戏。你背着吉他走出去，没有回头，也没有哭。我觉得真正下定决心离开的人不会歇斯底里。人只有在还抱有期待的时候才会反复争辩。谢谢你陪我走过《雾中人》。谢谢你让我知道，原来有时候坚持一件事情，不是因为相信它一定会赢，而只是因为不想变成自己讨厌的大人。</p><p>我想以后很长时间里，我都会记得你坐在录音室灯光下面写歌的样子，也会记得你最后终于离开的背影。希望以后不管在哪里，你都还能继续写自己真正想写的歌。</p><p>——徐予安</p>', 
                stats: { repost: "32.6万", comment: "14.5万", like: "43.3万"},
                comments: []
            },
            {
                id: "p3",
                time: "2019年2月1日 10:14",
                body: "foggy…",
                images:["../../images/dawu.png"],
                stats: { repost: "11.6万", comment: "10.5万", like: "25.7万"},
                comments: [
                    {
                        user: "不重要的路人甲",
                        avatar: "../../images/touxiang_buzhongyao.png",
                        body: "：就你还戛纳影后呢……野心赶不上能力，白日做梦算了",
                        time: "19-2-1 15:13",
                        subComments:[]
                    }
                ]            
            },
            {
                id: "p4",
                time: "2018年8月30日 19:53",
                body: '<p>昭昭：</p><p>拍《落日晴空》的时候，我一直觉得你不是一个会被喜欢的角色。至少不是那种很容易被喜欢的人。你似乎总是很别扭，不愿意承认自己难过，也不愿意表现自己在乎。有人说你像刺猬，我知道，你不是为了伤害谁才长出那些刺的，你只是太害怕被看穿了。</p><p>大家总觉得青春里的暗恋应该盛大又热烈，但事实上大部分时候都很沉默。视线相撞时先下意识躲开，课间操装作不经意地在人群里找来找去，经过ta的教室时慢慢放缓的脚步。很多人说你和宋允有一个人开口都不会是这个结局，可我觉得你们很像，用高傲自持掩饰害怕胆怯。如果答案不是自己期待的那个，一切还不如从没开始。</p><p>所以我真开心你决定往前走，让那个穿校服的人永远只留在回忆里。最后一场戏是你和宋允一起在走廊的栏杆上靠着看夕阳，远处的夕阳很漂亮，你们没有和彼此说任何话。夜幕完全降临后你们再也没有借口待在这里，于是你们就此分道扬镳。这其实不是你们最后一次见面，但这是你记忆中宋允最终的样子。</p><p>谢谢你让我演到你。很多时候我觉得不是我在理解你，而是你在提醒我，人其实可以不那么急着长大，也不用因为敏感和胆怯觉得羞耻。因为喜欢一个人本来就不是一件轻松的事情，而青春里那些说不出口的话，也不一定非要得到回应才算有意义。</p><p>愿你能成为自己想成为的样子。</p><p>——徐予安</p>', 
                stats: { repost: "18.6万", comment: "9.1万", like: "27.4万"},
                comments: [
                    {
                        user: "如果你会开始相信",
                        avatar: "../../images/touxiang_chuyang_weibo_xiaohao.jpg",
                        body: "：你是靠什么火的你忘了吗……现在是要割席吗",
                        time: "18-9-1 10:09",
                        subComments:[]
                    }
                ] 
            },


        ]
    },
    "lichuan": {
        name: "漓川师附表白墙",
        avatar: "../../images/touxiang_lichuanshifu.png",
        bio:"欢迎投稿。QQ：39642815",
        follow: 758, fans: "2.9万", likes: "315.2万",
        posts: [
            {
                id: "birthday",
                time: "2026年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "birthday",
                time: "2025年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "birthday",
                time: "2024年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "birthday",
                time: "2023年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "birthday",
                time: "2022年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "birthday",
                time: "2021年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "birthday",
                time: "2020年11月18日 00:00",
                type:"birthday",
                body:"今天是我的生日，快来祝福我吧~",
                stats: { repost: 0, comment: 14, like: 367},
                comments: []
            },
            {
                id: "p2",
                time: "2018年9月9日 11:56",
                body: '皮下即将开启人生新阶段，该账号从即日起停止运营，感谢各位同学的关注和支持，未来有缘江湖再见~',
                stats: { repost: 0, comment: 252, like: 1985},
                comments:  [
                    {
                        user: "不重要的路人乙",
                        avatar: "../../images/touxiang_buzhongyao.png",
                        body: "：啊！！好舍不得…是工作了吗？",
                        time: "18-9-9 16:37",
                        subComments: [
                            { user: "漓川师附表白墙", isAuthor: true, body: "：是！入职我女神签的公司了哈哈哈哈", time: "18-9-9 17:48" }
                        ]
                    }
                ]    
            },
        ]
    },

    "xuyuanxiaohao": {
        name: "许愿池的希腊少女",
        avatar: "../../images/touxiang_yuan_xiaohao.jpg",
        bio:"嘘，这是我们的秘密",
        follow: 172, fans: "11.3万", likes: "413.9万",
        posts: [
            {
                id: "p1",
                time: "2026年4月30日 17:22",
                body: "<p>昨天有个宝宝问我，每个人都会在20岁哭泣吗？</p><p>会的，我20岁的时候几乎每天都在哭。</p><p>二十多岁其实是一个很奇怪的年纪。我们会突然开始意识到，原来很多事情不是努力就一定有结果，原来自己也不知道什么是正确。一边觉得自己应该成熟了，一边又发现自己其实根本不知道该怎么面对这些事情。</p><p>但我后来觉得，哭其实不是一件坏事。</p><p>人只有还对生活有期待的时候，才会因为失去、因为不甘心、因为委屈而难过。如果一个人真的什么都无所谓了，反而不会哭了。</p><p>没事啦宝宝们，我们一起慢慢长大。</p>",
                stats: { repost: 428, comment: 142, like: 726},
                comments: []
            },
            {
                id: "p2",
                time: "2025年9月23日 14:37",
                body: '<p>以前总觉得，人一定要在某个年龄之前完成很多事。要变优秀，要被喜欢，，要走到“正确”的人生轨道上。好像只要慢一点、停下来一点，就会被整个世界甩掉。</p><p>后来我慢慢觉得，焦虑很多时候并不是因为你不够好，而是因为这个世界总在催你。催你快一点成功，快一点长大，快一点稳定下来，好像人生只要晚一步就彻底输了。<p>可是人为什么一定要按同一种速度活着？</p>我以前很怕被抛下。但是在很痛苦的时候，还假装没事，好像更痛苦。</p><p>宝宝们，其实好好活着就已经很厉害啦，晚一点也没有关系。</p>',
                stats: { repost: 327, comment: 153, like: 672},
                comments: []
            },
            {
                id: "p3",
                time: "2024年8月10日 10:14",
                body: "<p>我又长大一岁了！</p><p>这是我人生的第二个本命年</p><p>生日最好的礼物除了大家的祝福，还有我写的本子又被邵导看上了！</p><p>邵导说，很遗憾我没法出演，我说只要我的故事能被更多人看到，谁演我都很开心</p><p>我爱你们！谢谢大家陪我走到今天</p>",
                stats: { repost: 632, comment: 355, like: 1203},
                comments: []            
            },
            {
                id: "p4",
                time: "2023年6月3日 16:53",
                body: '<p>看看时间，又要高考了。</p><p>这段时间已经很辛苦了，能坚持走到这里，就已经很厉害了。</p><p>高考于去年的我而言像是一次涅槃，我总觉得如果没考好，我已经千疮百孔的人生更是毫无希望了。</p><p>但今年再看，似乎时间已经把所有厚重的期望洗得轻盈。</p><p>我不会说高考不重要，当然是重要的，但天平另一头如果放的是“时间”，什么都会变得没那么重要。</p><p>总之，放心去考吧！无论如何，太阳总会照常升起。</p>',
                stats: { repost: 442, comment: 234, like: 568},
                comments: [] 
            },
            {
                id: "p5",
                time: "2022年1月3日 16:53",
                body:"<p>一年啦。</p><p>当时觉得天塌了的事，现在也觉得没什么了。</p><p>非常感谢大家陪在我身边，没有你们我很难走到今天。</p><p>就这样一直一起走下去吧！</p>",
                stats: { repost: 351, comment: 166, like: 421},
                comments: [] 
            },
            {
                id:"p6",
                time: "2021年3月1日 11:14",
                body:"<p>好久不见</p><p>这条微博写了很久，删了很多版，不知道从哪里开始说。</p><p>离开娱乐圈没什么很特别的原因，就是很老生常谈的一句话，我开始越来越不认识自己了。</p><p>刚拍戏的时候我很喜欢读剧本。我会想这个人物为什么这样说话，为什么做这个决定，她害怕什么，她真正想要什么。我一直觉得演员最重要的事情，是诚实地理解一个人。</p><p>可是后来我慢慢发现，很多东西是可以被随便修改的。人物逻辑可以修改，情绪可以修改，故事可以修改，甚至连“表达本身”也可以被修改。大家会告诉你，市场喜欢什么、观众喜欢什么、什么样的东西更容易成功。起初我也会说服自己接受，我会想，也许本来就是这样的。</p><p>后来我发现我骗不了自己太久。<p>孟川川被改人设加塞情感线以后，我决定把表达权握在自己手里。《南/窗/下》是我自己写的剧本，自己联系的邵导。不是很精巧的故事，一个平淡的、安静的故事。然而我自己写的剧本都能被改得面目全非，我实在受不了了。</p><p>邵导很无奈地说，她尽力保全故事原本的面貌了，但是没有几个人能对付夏/兴，</p><p>和运营聊解约的时候他们很不理解。改本子、塞新人、下黑水，这些事任何一个经纪公司都会做，这么做也不是为了针对我，反而是想把我捧得更红。为什么我没办法接受？</p><p>我不知道，我就是没办法接受。</p><p>如果这真的是游戏规则，我决定离开。</p><p>前段时间我决定重新回到校园，参加明年的高考</p><p>说出来有点奇怪吧，我都21岁了，最近在做题的时候经常会一边崩溃一边怀疑人生，数学还是很讨厌，背书背到凌晨也还是会困。但很奇怪，我已经很久没有像现在这样，清楚地感觉到自己是在“活着”了。</p><p>是时候了，夏日曾经很盛大，我要重新开始生活了。</p>",
                isFan: true,
                stats: { repost:0,  comment: 738, like: 2491},
                comments: [] 
            },
            {
                id: "p7",
                time: "2018年9月4日 21:15",
                isFan: true,
                body:`
                    <p>这两天看到很多私信，也看到很多人因为视频被隐藏很难过，所以还是想认真说一下。</p>

                    <p>因为这件事情发生得很突然，我没有提前告诉你们，也没有及时解释，让很多一直陪着我的人觉得被丢下了。对不起。</p>

                    <p>其实那些视频对我来说一直都很重要。它们是我最开始学着表达自己的时候留下来的东西。我只是很想拍一点关于藏在友谊下的爱，关于“被理解”的东西。很多内容现在回头看其实挺幼稚的，镜头也晃，剪辑也很笨。但第一次有人在评论里和我说“原来不只有我这样”的时候，我真的开心了很久。</p>

                    <p>所以我从来没有觉得那些视频是“黑历史”,也没有想否认任何过去。</p>

                    <p>我知道很多人难过的不是视频本身，而是会觉得：“你是不是也开始觉得这些东西不能被公开提起了？”“你是不是火了以后就想和以前切割了？”</p>

                    <p>不是这样的。</p>

                    <p>我很感谢你们最开始喜欢我的原因，只是有时候现实会比想象里复杂一点。我现在刚刚开始工作，也还有很多自己暂时没有办法决定的事情。很多选择并不是“想不想”，而是“能不能”。</p>

                    <p>但我希望你们不要因此怀疑我，更不要因为这件事怀疑自己曾经喜欢过的那些内容。</p>

                    <p>我其实不太会说安慰人的话，也不知道怎么才能让大家完全不失望。但至少有一件事我可以很认真地告诉你们：</p>

                    <p>那些视频里的东西，我没有忘掉，以后也不会。</p>
                `,
                stats: { repost:0,  comment: 243, like: 752},
                comments: [] 
            },
            {
                id: "p8",
                time: "2017年5月19日 21:53",
                body: "呵呵现在还改不了用家人的生日做密码的习惯。。",
                stats: { repost: 0, comment: 18, like: 89},
                comments: [
                    {    
                    user: "如果你会开始相信",
                        avatar: "../../images/touxiang_chuyang_weibo_xiaohao.jpg",
                        body: "：我也是",
                        time: "17-5-19 22:09",
                        subComments:[]
                    }
                ]            
            },


        ]
    },
    "chuyangxiaohao":{
        name:"如果你会开始相信",
        avatar:"../../images/touxiang_chuyang_weibo_xiaohao.jpg",
        bio:"是时候了",
        follow: 2, fans: 2, likes: 0,
        posts:[
            {
                id:"p1",
                time:"2026年4月30日 15：13",
                body:`
                <p>主啊！是时候了。夏日曾经很盛大。</p>
                <p>把你的阴影落在日规上，</p>
                <p>让秋风刮过田野。</p>
                
                <p>让最后的果实长得丰满，</p>
                <p>再给它们两天南方的气候，</p>
                <p>迫使它们成熟，</p>
                <p>把最后的甘甜酿入浓酒。</p>
                
                <p>谁这时没有房屋，就不必建筑，</p>
                <p>谁这时孤独，就永远孤独，</p>
                <p>就醒着，读着，写着长信，</p>
                <p>在林荫道上来回</p>
                <p>不安地游荡，当着落叶纷飞。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p2",
                time:"2026年4月27日 14：10",
                body:`<p>我不愿意回家。</p>
                <p>月亮说他们让我回来其实是为了相亲。我能猜到，过年的时候就有这个意向了。</p>
                <p>要怎么样呢？假装我从来没出柜？假装我没提过喜欢女生？然后阖家欢乐地让我去结婚、生小孩？</p>
                <p>有时候我不知道自己该退到哪里他们才满意。填志愿时他们说就这一次以后再也会不管我，选工作时他们也这么说。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2025年12月24日 19：41",
                body:`<p>跟老妈老爸吵架了。</p>
                <p>倒也正常，我都很奇怪怎么到现在才开始吵。我还以为当初一说我的工作他们就会开始呢。</p>
                <p>我知道他们是为了我好，我也知道很多东西比我想象得重要。但是我总希望这一切可以等我自己去探索。</p>
                <p>可悲的是，其实我也不知道我捍卫的是对是错。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2025年7月12日 23：09",
                body:`<p>又看了一遍《雾中人》，当年要不是看了这个电影，我也不会萌生当贝斯手的念头。</p>
                <p>乐符从我手边流走，我感觉到痛苦和幸福在一起共振。</p>
                <p>好喜欢这个工作，好喜欢贝斯，好喜欢音乐。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2022年9月1日 20：07",
                body:`<p>楚月你真把我害惨了！</p>
                <p>也不能完全怪她……而且这种事总会发生的。</p>
                <p>说我会把妹妹带坏也太好笑了，且不论楚月和我谁更坏，讲得好像txl会传染一样。如果会就好了，我要把全世界变成一个巨大的txl。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2021年6月10日 11：21",
                body:`<p>高考完以后一打开手机就看到圆姐小号的微博，圆姐我真的会爱你一辈子</p>
                <p>不知道该不该告诉雨兰，主要不知道该不该告诉雨兰我是怎么知道她的小号的……</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2020年10月7日 23：00",
                body:`<p>其实我没有那么喜欢孟川川，好吧不喜欢后半部分，前半部分还是很精彩的。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2020年7月10日 01：14",
                body:`<p>《雾中人》真的会是我的人生电影……我太喜欢凯拉和格蕾了……</p>
                <p>雨兰了解我了解得有点过分。我真的想试试贝斯了。</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2018年9月4日 02：21",
                body:`好吧！！我还是很爱你圆姐`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2018年8月29日 01：16",
                body:`为什么要隐藏视频……连你也不愿意承认了吗`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2018年8月18日 13：52",
                body:`<p>我圆居然因为偶像剧火了……有种宝藏被发现的感觉！</p>
                <p>雨兰也开始追她更是让我五味杂陈。当然不是因为小气，只是如果她看到圆姐以前的视频，知道我喜欢女孩，会不会疏远我？</p>
                <p>还是先假装不知道圆姐以前的视频吧</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
            {
                id:"p3",
                time:"2017年7月22日 16：14",
                body:`<p>刷到一个做情景视频做得很好的博主！</p>
                <p>好像也喜欢女孩呀</p>
                <p>原来我不是异类啊</p>
                <p>她好勇敢，在公共平台发出来。我也想要做一个很勇敢的人</p>`,
                stats:{ repost: 0, comment: 0, like: 0 },
                isPrivate:true,
                comment:[]
            },
        ]

    }

};


// 2. 初始化页面：检测 URL 参数 (?user=xxx)
window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const userId = params.get('user') || 'yolen'; 
    renderPage(userId);
    setupSearch();
};

// 3. 渲染页面函数
function renderPage(userId) {
    const data = database[userId];
    if (!data) return;
    // ✨【新增代码】：动态修改浏览器的标签页标题
    if (data.name) {
        document.title = `${data.name}的微博主页`;
    } else {
        document.title = "微博主页"; // 兜底标题
    }

    // ✨【解密游戏核心】：获取当前登录的账号身份，若未登录（访客状态）默认是玩家 'yolen'
    const currentLoggedInUser = localStorage.getItem('current_user') || 'yolen'; 

    // 更新个人资料
    document.getElementById('profile-name').innerHTML = data.name + (userId === 'xuyuan' ? ' <span class="vip-icon">👑</span>' : '');
    document.getElementById('main-avatar').src = data.avatar;
    document.getElementById('stat-follow').innerText = data.follow;
    document.getElementById('stat-fans').innerText = data.fans;
    document.getElementById('stat-likes').innerText = data.likes;

    // 简介
    const bioTextEl = document.getElementById('bio-text');
    if (bioTextEl) {
        bioTextEl.innerText = data.bio || '暂无简介';
    }
    
    // 生成微博卡片
    const feed = document.getElementById('feed-container');
    feed.innerHTML = ''; // 清空旧内容

    data.posts.forEach(post => {
        
        // ✨：隐私微博查看权限拦截
        // 如果微博被标记为隐私(isPrivate: true)，且【当前主页的主人 userId】不等于【当前登录的看客 currentLoggedInUser】
        // 则直接 return 跳过本次循环，别人看这个主页时，这条隐私微博会直接“隐形”
        if (post.isPrivate && userId !== currentLoggedInUser) {
            return; 
        }

// --- 🎈 生日自动发博专用模板 🎈 ---
        if (post.type === "birthday") {
            feed.innerHTML += `
                <article class="weibo-card birthday-card">
                    <div class="birthday-ribbon"></div>
                    
                    <div class="card-header">
                        <div class="sub-avatar"><img src="${data.avatar}" class="avatar-img"></div>
                        <div class="user-meta">
                            <div class="nickname">${data.name} ${data.isVip ? '<span class="vip-icon">👑</span>' : ''}</div>
                            <div class="post-time">${post.time} 来自 微博生日助手</div>
                        </div>
                    </div>
                    
                    <div class="post-body">
                        <p class="weibo-text">${post.body}</p>
                        
                        <div class="birthday-banner">
                            <div class="cake-icon">🎂</div>
                            <div class="birthday-subtitle">快来留下你的生日祝福吧 ~</div>
                        </div>
                    </div>

                </article>
            `;
            return; // 渲染完生日模板后，直接跳过后面的普通微博渲染流程
        }
        // 判断当前微博是否有图片，并拼接图片 HTML
        let imagesHtml = '';
        if (post.images && post.images.length > 0) {
            imagesHtml = `<div class="weibo-image-box">`;
            post.images.forEach(imgSrc => {
                imagesHtml += `<img src="${imgSrc}" class="weibo-post-img" alt="微博图片">`;
            });
            imagesHtml += `</div>`;
        }

        let repostHtml = post.repost ? `
            <div class="repost-container">
                <div class="repost-user">${post.repost.user}</div>
                <div class="repost-content">${post.repost.content}</div>
                <div class="repost-footer">
                    <span class="repost-time">${post.repost.time}</span>
                    <div class="repost-stats">${post.repost.stats}</div>
                </div>
            </div>` : '';

        // ✨【安全优化】：主评论和子评论都加上 || []，无论怎么漏写数据都绝对不会卡死报错！
        let commentsHtml = (post.comments || []).map(cmt => `
            <div class="comment-item">
                <img src="${cmt.avatar}" class="comment-avatar">
                <div class="comment-content">
                    <div class="comment-text">
                        <span class="comment-user">${cmt.user}</span> 
                        <span class="comment-body">${cmt.body}</span>
                    </div>
                    <div class="comment-info">${cmt.time}</div>
                    <div class="sub-comment-list">
                        ${(cmt.subComments || []).map(sub => `
                            <div class="sub-comment-item">
                                <span class="comment-user">${sub.user}</span> 
                                ${sub.isAuthor ? '<span class="badge-author">博主</span>' : ''}
                                <span class="comment-body">${sub.body}</span>
                                <div class="comment-info">${sub.time}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `).join('');
                            // --- ✨【核心修改】：动态生成“仅自己可见”的顶部条 ---
        let privateBadgeHtml = '';
        if (post.isPrivate) {
            privateBadgeHtml = `
                <div class="private-post-status">
                    <span>仅自己可见</span>
                </div>
            `;
        }else if(post.isFan){
            privateBadgeHtml = `
                <div class="private-post-status">
                    <span>仅粉丝可见</span>
                </div>
            `;
        }



        // 3. 拼接整个卡片
        feed.innerHTML += `
            <article class="weibo-card">
                ${privateBadgeHtml}
                <div class="card-header">
                    <div class="sub-avatar"><img src="${data.avatar}" class="avatar-img"></div>
                    <div class="user-meta">
                        <div class="nickname">${data.name} ${data.isVip ? '<span class="vip-icon">👑</span>' : ''}</div>
                        <div class="post-time">${post.time} 来自 我的电脑</div>
                    </div>
                </div>
                <div class="post-body">
                    <p class="weibo-text">${post.body}</p>
                    
                    ${imagesHtml}
                    
                    ${repostHtml}
                </div>
                <div class="card-footer">
                    <div class="footer-btn">🔁 ${post.stats?.repost || '转发'}</div>
                    <div class="footer-btn">💬 ${post.stats?.comment || '评论'}</div>
                    <div class="footer-btn">👍 ${post.stats?.like || '赞'}</div>
                </div>
                <div class="comments-section">
                    ${commentsHtml}
                </div>
            </article>
        `;
    });
}

// 4. 搜索逻辑
function setupSearch() {
    const input = document.getElementById('weibo-search-input');
    const results = document.getElementById('search-results');

    input.addEventListener('input', function() {
        if (this.value === '徐予安yuan') {
            results.style.display = 'block';
            results.innerHTML = `
                <div class="search-result-item" onclick="window.open('weibo.html?user=xuyuan', '_blank')">
                    <span class="at-user">@徐予安yuan</span>
                </div>`;
        } else if(this.value === '漓川师附表白墙'){
            results.style.display = 'block';
            results.innerHTML = `
                <div class="search-result-item" onclick="window.open('weibo.html?user=lichuan', '_blank')">
                    <span class="at-user">@漓川师附表白墙</span>
                </div>`;
        } else if(this.value === '许愿池的希腊少女'){
            results.style.display = 'block';
            results.innerHTML = `
                <div class="search-result-item" onclick="window.open('weibo.html?user=xuyuanxiaohao', '_blank')">
                    <span class="at-user">@许愿池的希腊少女</span>
                </div>`;
        } else if(this.value === '楚young'){
            results.style.display = 'block';
            results.innerHTML = `
                <div class="search-result-item" onclick="window.open('weibo.html?user=chuyang', '_blank')">
                    <span class="at-user">@楚young</span>
                </div>`;
        } else if(this.value === '如果你会开始相信'){
            results.style.display = 'block';
            results.innerHTML = `
                <div class="search-result-item" onclick="window.open('weibo.html?user=chuyangxiaohao', '_blank')">
                    <span class="at-user">@如果你会开始相信</span>
                </div>`;
        } else {
            results.style.display = 'none';
        }
    });
}

// 退出登录函数
function logout() {
    if (confirm("确定要退出当前账号吗？")) {
        // ✨【退出重置】：退出登录时，清空当前存储的登录身份，让游戏身份回归默认访客
        localStorage.removeItem('current_user');
        window.location.href = "weibo_login.html";
    }
}