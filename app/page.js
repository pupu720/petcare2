const services = [
  ["基础香波洗护", "清洁、护毛、吹干、梳通、耳道清洁、指甲修剪，适合日常维护。", "✦"],
  ["美容造型精修", "圆头、泰迪装、短毛清爽剪、脚底毛修整，让造型更利落可爱。", "✂"],
  ["皮毛舒缓 SPA", "针对干燥、打结、换毛季状态，搭配温和护理与低刺激流程。", "✓"],
  ["到店健康记录", "记录毛发、皮肤、耳朵、脚垫情况，方便下次护理延续跟踪。", "⌖"],
];

const prices = [
  ["日常护理", "基础洁净浴", "¥88", ["香波清洁与护毛", "吹干梳通", "耳道、指甲、脚底毛基础处理"]],
  ["最多预约", "洗护美容全套", "¥168", ["基础洁净浴全部内容", "脸部、臀部、脚部精修", "护理报告与造型照片"], true],
  ["换毛季推荐", "舒缓 SPA 护理", "¥228", ["皮毛状态评估", "深层梳理与柔顺护理", "脚垫护理与除浮毛"]],
];

const reviews = [
  ["我家狗子以前很怕吹风，这次护理师分段吹干，还给我看了耳朵状态，感觉很专业。", "林", "布丁主人 · 小型犬"],
  ["猫咪洗完没有炸毛，毛摸起来很蓬松。预约制不用等太久，这点很加分。", "周", "奶盖主人 · 长毛猫"],
  ["修剪得很自然，不是那种一刀切的感觉。结束后还发了护理建议，挺贴心。", "陈", "可乐主人 · 泰迪"],
];

function Icon({ children }) {
  return <span aria-hidden="true">{children}</span>;
}

export default function Home() {
  return (
    <>
      <header className="topbar">
        <nav className="shell nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="泡泡爪印首页">
            <span className="brand-mark" aria-hidden="true">♧</span>
            泡泡爪印宠物洗护
          </a>
          <div className="nav-links" aria-label="页面区块">
            <a href="#services">服务</a>
            <a href="#care">护理环境</a>
            <a href="#prices">套餐</a>
            <a href="#reviews">口碑</a>
          </div>
          <a className="btn btn-primary" href="#booking" aria-label="立即预约">
            <Icon>□</Icon>预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="门店介绍">
          <div className="shell">
            <div className="hero-inner">
              <p className="eyebrow"><Icon>☆</Icon>猫狗友好 · 透明护理 · 预约制到店</p>
              <h1>让毛孩子洗得干净，也放松。</h1>
              <p>泡泡爪印专注宠物洗护、美容造型与皮毛护理。独立洗护间、低噪吹干、温和用品，让每一次到店都更安心。</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#booking"><Icon>☎</Icon>立即预约洗护</a>
                <a className="btn btn-secondary" href="#prices">查看套餐</a>
              </div>
              <div className="hero-stats" aria-label="门店数据">
                <div className="stat"><strong>4.9/5</strong><span>到店用户评分</span></div>
                <div className="stat"><strong>35min</strong><span>小型犬基础洗护起</span></div>
                <div className="stat"><strong>1v1</strong><span>专属护理师跟进</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="shell">
            <div className="section-head">
              <h2>洗护服务</h2>
              <p>从日常清洁到精修造型，根据宠物体型、毛量、皮肤状态和情绪反应安排护理流程。</p>
            </div>
            <div className="service-grid">
              {services.map(([title, text, icon]) => (
                <article className="service-card" key={title}>
                  <div className="service-icon" aria-hidden="true">{icon}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="story" id="care">
          <div className="shell story-grid">
            <div className="photo-stack" aria-label="门店环境照片">
              <figure className="photo-main">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/25/TIKITA-TOILETTAGE-2.jpg" alt="护理师为宠物做洗护" />
              </figure>
              <figure className="photo-small">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Dog_grooming.JPG" alt="放松的宠物接受梳理护理" />
              </figure>
            </div>
            <div className="story-copy">
              <p className="eyebrow"><Icon>✓</Icon>细节决定安心感</p>
              <h2>先安抚，再清洁；先观察，再护理。</h2>
              <p>我们不赶流程。每只宠物到店后先适应环境，再由护理师确认毛结、皮肤、耳道和情绪状态。洗护过程中使用分区工具，猫犬分时段安排，减少互相干扰。</p>
              <ul className="check-list">
                <li><span className="check">✓</span>低敏香波与一次性护理耗材可选</li>
                <li><span className="check">✓</span>独立烘干区，减少噪音与等待焦虑</li>
                <li><span className="check">✓</span>护理完成发送照片与注意事项</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="prices">
          <div className="shell">
            <div className="section-head">
              <h2>热门套餐</h2>
              <p>价格会根据体型、毛量、打结程度微调，到店前可先发送照片预估。</p>
            </div>
            <div className="price-grid">
              {prices.map(([tag, title, amount, items, featured]) => (
                <article className={`price-card${featured ? " featured" : ""}`} key={title}>
                  <span className="tag">{tag}</span>
                  <h3>{title}</h3>
                  <p className="price">{amount} <small>起</small></p>
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="shell">
            <div className="section-head">
              <h2>主人反馈</h2>
              <p>我们相信好口碑来自稳定的服务体验，也来自护理师愿意多解释一句。</p>
            </div>
            <div className="review-grid">
              {reviews.map(([text, avatar, name]) => (
                <article className="review-card" key={name}>
                  <div className="stars" aria-label="五星评价">★★★★★</div>
                  <p>{text}</p>
                  <div className="customer"><span className="avatar">{avatar}</span>{name}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="shell booking-grid">
            <div>
              <p className="eyebrow" style={{ color: "#dff5f7" }}><Icon>✉</Icon>预约到店</p>
              <h2>告诉我们它的名字和状态，剩下交给护理师。</h2>
              <p>填写预约信息后，门店会在营业时间内联系确认。急单可直接电话咨询。</p>
              <div className="contact-items">
                <div className="contact-item"><Icon>☎</Icon>400-888-6620</div>
                <div className="contact-item"><Icon>⌖</Icon>城市中心 · 梧桐路 88 号 1F</div>
                <div className="contact-item"><Icon>◷</Icon>周一至周日 10:00 - 20:30</div>
              </div>
            </div>
            <form className="booking-form" action="#" method="post">
              <label>主人姓名<input type="text" name="owner" placeholder="例如：王女士" required /></label>
              <label>联系电话<input type="tel" name="phone" placeholder="请输入手机号" required /></label>
              <label>宠物类型<select name="pet" required defaultValue=""><option value="">请选择</option><option>小型犬</option><option>中大型犬</option><option>短毛猫</option><option>长毛猫</option></select></label>
              <label>预约服务<select name="service" required defaultValue=""><option value="">请选择</option><option>基础洁净浴</option><option>洗护美容全套</option><option>舒缓 SPA 护理</option><option>到店评估后决定</option></select></label>
              <label className="full">备注<textarea name="note" placeholder="可填写宠物名字、年龄、毛结情况、是否怕水或怕吹风" /></label>
              <div className="full"><button className="btn btn-primary" type="submit"><Icon>➤</Icon>提交预约</button></div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-inner">
          <div>© 2026 泡泡爪印宠物洗护店 · 温柔清洁，认真护理</div>
          <div className="socials" aria-label="社交媒体">
            <a href="#" aria-label="微信">微</a>
            <a href="#" aria-label="电话">☎</a>
          </div>
        </div>
      </footer>
    </>
  );
}
