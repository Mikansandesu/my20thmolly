import React, { useState, useEffect, useRef } from 'react';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showPopup, setShowPopup] = useState(false);
  const audioRef = useRef(null);
  const sectionsRef = useRef({});

  const toggleBGM = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePurchase = () => {
    // 引导到泡泡玛特抽盒机微信小程序
    window.location.href = 'weixin://dl/business/?t=xxxxxx';
  };

  const handleShare = () => {
    setShowPopup(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      Object.entries(sectionsRef.current).forEach(([id, ref]) => {
        if (ref && ref.offsetTop <= scrollPosition && 
            ref.offsetTop + ref.offsetHeight > scrollPosition) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    sectionsRef.current[sectionId]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      {/* 背景音乐 */}
      <audio ref={audioRef} loop>
        <source src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20pop%20music%20background&image_size=square" type="audio/mpeg" />
      </audio>
      
      {/* 背景音乐控制 */}
      <div className="bgm-container" onClick={toggleBGM}>
        <i className={`fa ${isPlaying ? 'fa-pause' : 'fa-play'} bgm-icon ${isPlaying ? 'playing' : ''}`}></i>
      </div>

      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 bg-white bg-opacity-90 backdrop-blur-sm z-50 shadow-sm">
        <div className="container-custom flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=POP%20MART%20logo%20minimal%20design&image_size=square" 
              alt="POP MART" 
              className="h-10"
            />
            <span className="font-bold text-xl">MOLLY 20th</span>
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'story', 'products', 'interactive', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`font-medium transition-colors ${activeSection === section ? 'text-primary' : 'text-dark hover:text-primary'}`}
              >
                {{
                  home: '首页',
                  story: 'MOLLY的故事',
                  products: '限定产品',
                  interactive: '互动环节',
                  contact: '联系我们'
                }[section]}
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button className="text-dark">
              <i className="fa fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* 首页 Hero Section */}
      <section 
        ref={el => sectionsRef.current['home'] = el}
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage: `url(https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=colorful%20background%20with%20yellow%20flowers%20and%20blue%20sky%20cartoon%20style&image_size=landscape_16_9)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-light opacity-70"></div>
        <div className="container-custom relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-dark">
              MOLLY与她的<span className="text-gradient">20载</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-dark max-w-3xl mx-auto">
              20年的陪伴，20年的成长，MOLLY与你一起创造美好回忆
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg py-3 px-8">
                探索MOLLY的世界
              </button>
              <button className="btn-secondary text-lg py-3 px-8">
                了解更多
              </button>
            </div>
          </div>
          <div className="mt-20">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MOLLY%20cartoon%20character%20with%20paintbrush%20and%20palette%20flying%20with%20yellow%20flower%20colorful%20vibrant%20style&image_size=square" 
              alt="MOLLY" 
              className="w-64 md:w-80 lg:w-96 animate-float mx-auto"
            />
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="fa fa-chevron-down text-2xl text-dark"></i>
        </div>
      </section>

      {/* MOLLY的故事 */}
      <section 
        ref={el => sectionsRef.current['story'] = el}
        className="section-padding bg-light"
      >
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">MOLLY的成长历程</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              从2006年诞生至今，MOLLY已经陪伴我们走过了20个年头，一起回顾她的成长故事
            </p>
          </div>

          <div className="relative">
            {/* 时间线 */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-primary transform -translate-x-1/2"></div>
            
            {[
              {
                year: '2006',
                title: '经典小画家MOLLY',
                description: '在艺术家Kenny笔下诞生，灵感来源于一个手持画笔的小女孩，她有着湖蓝色的眼睛和金色微卷的短发，嘟着嘴认真画画的样子像是完全沉浸在自己的创作世界里。',
                image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MOLLY%20classic%20painter%20character%20with%20blue%20eyes%20and%20blonde%20hair%20cartoon%20style&image_size=square',
                left: true
              },
              {
                year: '2007',
                title: 'ROYAL MOLLY',
                description: '童心王国的守护者形象诞生，从她戴上皇冠的那一刻起，就成为玩具王国的主人，守护身边每一个人的童年，守护他们心中那个无拘无束的小孩。',
                image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MOLLY%20with%20crown%20royal%20guardian%20cartoon%20style&image_size=square',
                left: false
              },
              {
                year: '2014',
                title: 'SPACE MOLLY',
                description: '怀揣勇气、好奇心与想象力诞生，她穿上太空服、戴上宇航员头盔，在宇宙中勇敢前行，无畏的探索着未知的一切。',
                image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MOLLY%20in%20space%20astronaut%20suit%20exploring%20cartoon%20style&image_size=square',
                left: true
              },
              {
                year: '2024',
                title: 'Baby Molly',
                description: '3岁的Baby Molly诞生，她的出现让你无论在什么年纪都留出一个位置给孩童时期的自己，可以放肆倾吐所有委屈，可以做任何你好奇、想做的事情。',
                image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Baby%20MOLLY%20cute%20toddler%20cartoon%20style&image_size=square',
                left: false
              },
              {
                year: '2025',
                title: 'Angry Molly',
                description: '作为MOLLY延展出的独立形象出现，从倔强撅嘴小画家身份出发，在情感表达上延伸出充满活力的"愤怒"。但"Angry"并非单纯的情绪，而是一种"燃烧"的炽热生命力。',
                image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Angry%20MOLLY%20with%20fiery%20expression%20cartoon%20style&image_size=square',
                left: true
              }
            ].map((item, index) => (
              <div key={index} className={`flex flex-col ${item.left ? 'md:flex-row' : 'md:flex-row-reverse'} items-center mb-20`}>
                <div className={`w-full md:w-1/2 ${item.left ? 'md:pr-12 text-right' : 'md:pl-12 text-left'}`}>
                  <div className={`inline-block bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl mb-4 ${item.left ? 'md:ml-auto' : ''}`}>
                    {item.year}
                  </div>
                  <h3 className="font-bold text-2xl mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-6">{item.description}</p>
                </div>
                <div className="hidden md:block w-12 h-12 rounded-full bg-white border-4 border-primary z-10"></div>
                <div className="w-full md:w-1/2 mt-6 md:mt-0">
                  <div className="card card-hover rounded-xl overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-64 object-contain p-4 bg-light"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 产品展示 */}
      <section 
        ref={el => sectionsRef.current['products'] = el}
        className="section-padding bg-gradient-to-br from-light to-secondary bg-opacity-30"
      >
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">20周年限定产品</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              探索MOLLY20周年限定系列产品，每一款都承载着20年的美好回忆
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="card card-hover rounded-xl overflow-hidden">
                <div className="relative">
                  <img 
                    src={`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MOLLY%2020th%20anniversary%20limited%20edition%20toy%20figure%20${item}%20colorful%20vibrant%20design&image_size=square`} 
                    alt={`MOLLY 20周年限定 ${item}`} 
                    className="w-full h-64 object-contain p-6 bg-white"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    限定
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="font-bold text-xl mb-2">MOLLY 20周年限定系列 {item}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    20周年特别设计，限量发售
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary text-xl">¥699</span>
                    <button className="btn-primary py-2 px-6 text-sm" onClick={handlePurchase}>
                      立即购买
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 互动环节 */}
      <section 
        ref={el => sectionsRef.current['interactive'] = el}
        className="section-padding bg-light"
      >
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">互动环节</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              参与互动，赢取MOLLY20周年限定周边
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="card card-hover rounded-xl overflow-hidden p-8">
              <div className="text-center mb-6">
                <div className="inline-block bg-secondary text-white rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <i className="fa fa-paint-brush text-2xl"></i>
                </div>
                <h3 className="font-bold text-2xl mb-2">MOLLY性格测试</h3>
                <p className="text-gray-600">
                  回答几个问题，看看你最像哪个MOLLY形象
                </p>
              </div>
              <div className="space-y-6">
                {[
                  {
                    question: '你最喜欢的颜色是？',
                    options: ['明亮的黄色', '冷静的蓝色', '热情的红色', '神秘的紫色']
                  },
                  {
                    question: '你在空闲时间喜欢做什么？',
                    options: ['画画创作', '探索新事物', '与朋友聚会', '安静阅读']
                  },
                  {
                    question: '你面对挑战时的态度是？',
                    options: ['勇敢面对', '冷静分析', '寻求帮助', '坚持不懈']
                  }
                ].map((item, index) => (
                  <div key={index}>
                    <p className="font-medium mb-3">{item.question}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {item.options.map((option, optIndex) => (
                        <button key={optIndex} className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-secondary hover:text-white transition-colors">
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button className="btn-primary py-3 px-8">
                  查看结果
                </button>
              </div>
            </div>

            <div className="card card-hover rounded-xl overflow-hidden p-8">
              <div className="text-center mb-6">
                <div className="inline-block bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <i className="fa fa-heart text-2xl"></i>
                </div>
                <h3 className="font-bold text-2xl mb-2">分享你的MOLLY故事</h3>
                <p className="text-gray-600">
                  分享你与MOLLY的美好回忆，赢取限定周边
                </p>
              </div>
              <div className="space-y-4">
                <textarea 
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none h-40"
                  placeholder="写下你与MOLLY的故事..."
                ></textarea>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="你的名字"
                  />
                  <input 
                    type="text" 
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="联系方式"
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <input type="file" className="hidden" id="file-upload" />
                  <label htmlFor="file-upload" className="flex items-center text-gray-600 cursor-pointer hover:text-primary">
                    <i className="fa fa-upload mr-2"></i> 上传照片
                  </label>
                  <span className="text-sm text-gray-500">可选</span>
                </div>
              </div>
              <div className="mt-8 text-center">
                <button className="btn-primary py-3 px-8">
                  提交分享
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系我们 */}
      <section 
        ref={el => sectionsRef.current['contact'] = el}
        className="section-padding bg-dark text-white"
      >
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">联系我们</h2>
              <p className="mb-8 text-gray-300">
                如有任何问题或合作意向，欢迎联系我们
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-primary rounded-full p-2">
                    <i className="fa fa-map-marker"></i>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">地址</h4>
                    <p className="text-gray-400">北京市朝阳区建国路88号</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-primary rounded-full p-2">
                    <i className="fa fa-phone"></i>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">电话</h4>
                    <p className="text-gray-400">400-123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-primary rounded-full p-2">
                    <i className="fa fa-envelope"></i>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">邮箱</h4>
                    <p className="text-gray-400">contact@popmart.com</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'weibo', 'wechat'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition-colors">
                    <i className={`fa fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">留言咨询</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white"
                    placeholder="姓名"
                    required
                  />
                  <input 
                    type="email" 
                    className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white"
                    placeholder="邮箱"
                    required
                  />
                </div>
                <input 
                  type="text" 
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  placeholder="主题"
                  required
                />
                <textarea 
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg resize-none h-32 text-white"
                  placeholder="留言内容"
                  required
                ></textarea>
                <button type="submit" className="btn-primary w-full py-3">
                  提交留言
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 分享弹窗 */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 animate-zoom-in">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">分享给好友</h3>
              <p className="text-gray-600 mb-6">分享MOLLY20周年活动，邀请好友一起参与</p>
              <div className="flex justify-center space-x-6 mb-6">
                {['微信', '朋友圈', '微博', 'QQ'].map((platform, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-2">
                      <i className={`fa fa-${['wechat', 'wechat', 'weibo', 'qq'][index]} text-2xl text-primary`}></i>
                    </div>
                    <span className="text-sm">{platform}</span>
                  </div>
                ))}
              </div>
              <button 
                className="btn-primary w-full py-3" 
                onClick={() => setShowPopup(false)}
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 页脚 */}
      <footer className="bg-dark text-gray-400 py-8">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=POP%20MART%20logo%20minimal%20design&image_size=square" 
                  alt="POP MART" 
                  className="h-8"
                />
                <span className="font-bold text-white">POP MART</span>
              </div>
              <p className="mt-2 text-sm">© 2026 POP MART. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="hover:text-white transition-colors">关于我们</a>
              <a href="#" className="hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white transition-colors">服务条款</a>
              <a href="#" className="hover:text-white transition-colors">常见问题</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;