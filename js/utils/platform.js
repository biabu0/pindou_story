// 拼豆物语 - 抖音小游戏平台适配层
// 自动检测运行环境，浏览器开发/抖音小游戏双兼容

const isDouyin = typeof tt !== 'undefined' && tt.getSystemInfoSync;

// ==================== 存储适配 ====================
if (isDouyin) {
  const _Storage = {
    save(gameState) {
      try {
        tt.setStorageSync('pindou_save', JSON.stringify(gameState));
        return true;
      } catch (e) { return false; }
    },
    load() {
      try {
        const raw = tt.getStorageSync('pindou_save');
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data.gameDate) data.gameDate = { year: 1026, month: 10, day: 1 };
        if (!data.xp) data.xp = 0;
        if (!data.activeOwner) { data.activeOwner = 'cat'; data.ownedOwners = ['cat']; }
        if (!data.dailyGoldEarned) data.dailyGoldEarned = 0;
        if (!data.dailyOrderPool) data.dailyOrderPool = [];
        if (!data.customerRelations) data.customerRelations = {};
        if (!data.gallery) data.gallery = {};
        return data;
      } catch (e) { return null; }
    },
    reset() {
      try { tt.removeStorageSync('pindou_save'); } catch (e) {}
    }
  };
  Storage = _Storage;
}

// ==================== 音频适配 ====================
if (isDouyin) {
  // 抖音内部音频上下文管理器
  const _audioContexts = {};
  const _bgMusic = { current: null };

  AUDIO.init = function() { /* 抖音不需要手动init */ };

  AUDIO.ensureContext = function() { /* 抖音不需要 */ };

  AUDIO._playDYSound = function(type, freq, duration) {
    // 抖音播放短音效 - 使用简化方案
    // 实际使用中替换为预录的音效文件
  };

  AUDIO.stopMusic = function() {
    if (_bgMusic.current) {
      _bgMusic.current.stop();
      _bgMusic.current.destroy();
      _bgMusic.current = null;
    }
    if (this._musicTimer) clearTimeout(this._musicTimer);
  };

  AUDIO.playMenuMusic = function() {
    if (!this.musicEnabled) return;
    this.stopMusic();
    const audio = tt.createInnerAudioContext();
    audio.src = 'assets/audio/menu_bgm.wav';
    audio.loop = true;
    audio.volume = 0.25;
    audio.play();
    _bgMusic.current = audio;
  };

  AUDIO.playCraftMusic = function() {
    if (!this.musicEnabled) return;
    this.stopMusic();
    const audio = tt.createInnerAudioContext();
    audio.src = 'assets/audio/craft_bgm.mp3';
    audio.loop = true;
    audio.volume = 0.2;
    audio.play();
    _bgMusic.current = audio;
  };

  AUDIO.playScoreMusic = function(stars) {
    if (!this.musicEnabled) return;
    this.stopMusic();
    // 评分音乐用短音效替代
  };

  // 音效简化 - 抖音上替换为音频文件
  AUDIO.playBeadPlace = function() { if(this.sfxEnabled) _playDYSfx('bead_place'); };
  AUDIO.playBeadRemove = function() { if(this.sfxEnabled) _playDYSfx('bead_remove'); };
  AUDIO.playButtonClick = function() { if(this.sfxEnabled) _playDYSfx('click'); };
  AUDIO.playSubmit = function() { if(this.sfxEnabled) _playDYSfx('submit'); };
  AUDIO.playCoin = function() { if(this.sfxEnabled) _playDYSfx('coin'); };
  AUDIO.playScore3Star = function() { if(this.sfxEnabled) _playDYSfx('score3'); };
  AUDIO.playScore2Star = function() { if(this.sfxEnabled) _playDYSfx('score2'); };
  AUDIO.playScore1Star = function() { if(this.sfxEnabled) _playDYSfx('score1'); };
  AUDIO.playScore0Star = function() { if(this.sfxEnabled) _playDYSfx('score0'); };
  AUDIO.playCheckHint = function() { if(this.sfxEnabled) _playDYSfx('hint'); };

  function _playDYSfx(name) {
    try {
      const audio = tt.createInnerAudioContext();
      audio.src = 'assets/audio/' + name + '.wav';
      audio.volume = 0.4;
      audio.play();
      audio.onEnded(() => audio.destroy());
    } catch(e) {}
  }
}

// ==================== 照片上传适配 ====================
window._douyinChooseImage = function(callback) {
  if (isDouyin) {
    tt.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success(res) {
        callback(res.tempFilePaths[0]);
      }
    });
  } else {
    // 浏览器回退 - 使用隐藏的file input
    const input = document.getElementById('photoInput');
    if (input) {
      input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(ev) { callback(ev.target.result); };
        reader.readAsDataURL(file);
      };
      input.click();
    }
  }
};

// ==================== 广告API预留 ====================
const AdManager = {
  _videoAd: null,
  _bannerAd: null,

  // 激励视频
  showRewardedVideo(onSuccess, onFail) {
    if (!isDouyin) {
      // 浏览器模拟：直接给奖励
      if (onSuccess) onSuccess();
      return;
    }
    if (!this._videoAd) {
      this._videoAd = tt.createRewardedVideoAd({ adUnitId: 'YOUR_AD_UNIT_ID' });
      this._videoAd.onClose(res => {
        if (res.isEnded && onSuccess) onSuccess();
        else if (onFail) onFail();
      });
    }
    this._videoAd.show().catch(() => {
      this._videoAd.load().then(() => this._videoAd.show());
    });
  },

  // Banner广告
  showBanner(adUnitId) {
    if (!isDouyin) return;
    if (!this._bannerAd) {
      const sys = tt.getSystemInfoSync();
      this._bannerAd = tt.createBannerAd({
        adUnitId: adUnitId || 'YOUR_BANNER_ID',
        style: { left: 0, top: sys.windowHeight - 100, width: sys.windowWidth }
      });
    }
    this._bannerAd.show();
  },

  hideBanner() {
    if (this._bannerAd) this._bannerAd.hide();
  }
};

// ==================== 分享API预留 ====================
function shareGame() {
  if (!isDouyin) {
    alert('分享功能在抖音小游戏中可用');
    return;
  }
  tt.shareAppMessage({
    title: '拼豆物语 - 用一颗颗豆子拼出温暖的小世界',
    imageUrl: '',
    query: ''
  });
}

// 环境检测日志
console.log('运行环境:', isDouyin ? '抖音小游戏' : '浏览器开发');
