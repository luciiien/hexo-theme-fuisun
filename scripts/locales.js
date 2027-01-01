'use strict';

// Hexo date() passes the site language to Moment. Moment has zh-cn and zh-hk, not zh-Hans or zh-Hant.
const moment = require('moment-timezone');

require('moment/locale/zh-cn');
require('moment/locale/zh-hk');

moment.defineLocale('zh-hans', { parentLocale: 'zh-cn' });
moment.defineLocale('zh-hant', { parentLocale: 'zh-hk' });
