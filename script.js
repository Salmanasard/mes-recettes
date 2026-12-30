const root=document.documentElement;function setTheme(theme){root.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#172522':'#faf5eb')}setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.querySelector('#theme')?.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[’‘]/g,"'").trim();const cat=document.querySelector('#catalogue');if(cat){const search=document.querySelector('#search'),category=document.querySelector('#category');fetch('catalogue.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
const compare=(a,b)=>a.localeCompare(b,'fr',{sensitivity:'base'});
const categories=[...new Set(data.map(r=>r.category))].sort(compare);let selected='';
for(const c of ['',...categories]){const btn=document.createElement('button');btn.type='button';btn.textContent=c||'Toutes';btn.dataset.category=c;btn.setAttribute('aria-pressed',String(c===selected));btn.onclick=()=>{selected=c;for(const b of category.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.category===selected));draw()};category.append(btn)}
function draw(){cat.replaceChildren();const rows=data.filter(r=>(!selected||r.category===selected)&&norm([r.title,...(r.ingredients||[])].join(' ')).includes(norm(search.value))).sort((a,b)=>compare(a.category,b.category)||compare(a.title,b.title));
let group,grid;for(const r of rows){if(group!==r.category){group=r.category;const section=document.createElement('section');const heading=document.createElement('h2');heading.className='category-heading';heading.textContent=group;section.append(heading);grid=document.createElement('div');grid.className='recipe-grid';section.append(grid);cat.append(section)}const a=document.createElement('a');a.className='recipe';a.href=r.url;if(r.image){const img=document.createElement('img');img.src=r.image;img.alt='';a.append(img)}const h=document.createElement('h3');h.textContent=r.title;a.append(h);grid.append(a)}if(!rows.length)cat.textContent=data.length?'Aucune recette trouvée.':'Aucune recette pour le moment.'}search.oninput=draw;draw()}).catch(()=>cat.textContent='Catalogue indisponible.')}const servings=document.querySelector('#servings');if(servings){const base=Number(servings.value);function scale(){const n=Number(servings.value);if(!(n>0&&base>0))return;document.querySelectorAll('[data-qty]').forEach(e=>e.textContent=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(Number(e.dataset.qty)*n/base))}servings.addEventListener('input',scale);scale()}if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register(new URL('sw.js',document.currentScript.src)).catch(()=>{});

;(()=>{const modules={"QR8bitByte":function(module,exports,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
"QRBitBuffer":function(module,exports,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
"QRErrorCorrectLevel":function(module,exports,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
"QRMaskPattern":function(module,exports,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
"QRMath":function(module,exports,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
"QRMode":function(module,exports,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
"QRPolynomial":function(module,exports,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
"QRRSBlock":function(module,exports,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
"QRUtil":function(module,exports,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},
"index":function(module,exports,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}}, cache={};function req(name){name=name.replace(/^\.\//,'');if(!cache[name]){const m={exports:{}};cache[name]=m;modules[name](m,m.exports,req)}return cache[name].exports}const QR=req('index');
const header=document.querySelector('header');if(!header)return;
const button=document.createElement('button');button.type='button';button.textContent='Partager';header.append(button);
const dialog=document.createElement('dialog');dialog.className='share-dialog';dialog.innerHTML='<h2>Partager cette page</h2><canvas aria-label="QR code de la page"></canvas><input readonly aria-label="Lien de partage"><p role="status"></p><button type="button" class="copy">Copier le lien</button> <button type="button" class="close">Fermer</button>';document.body.append(dialog);
const input=dialog.querySelector('input'),status=dialog.querySelector('p');button.onclick=()=>{const url=new URL(location.href);url.hash='';url.search='';input.value=url.href;status.textContent='';const canvas=dialog.querySelector('canvas');try{const qr=new QR(-1,1);qr.addData(url.href);qr.make();const n=qr.getModuleCount(),s=8;canvas.width=canvas.height=(n+8)*s;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*s,(y+4)*s,s,s);canvas.hidden=false}catch(e){canvas.hidden=true;status.textContent='QR code indisponible.'}dialog.showModal()};dialog.querySelector('.close').onclick=()=>dialog.close();dialog.querySelector('.copy').onclick=async()=>{try{await navigator.clipboard.writeText(input.value);dialog.close()}catch{input.select();status.textContent='Copiez le lien sélectionné.'}};
})();

// Maintien de l’écran allumé uniquement sur les fiches recettes.
;(() => {
  const header = document.querySelector('header');
  if (!header || !/\/recettes\/[^/]+\.html$/i.test(location.pathname)) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'wake-status';
  header.append(button);

  const nativeAvailable = typeof navigator.wakeLock?.request === 'function';
  let mode = nativeAvailable ? 'native' : 'fallback';
  try {
    if (sessionStorage.getItem('recettes-wake-fallback') === '1') mode = 'fallback';
  } catch (error) {}

  let active = true;
  let lock = null;
  let video = null;
  let nativePending = false;
  let videoPending = false;
  let videoError = false;
  let generation = 0;

  function visible() {
    return active && document.visibilityState === 'visible';
  }

  function updateStatus() {
    let label;
    let hint;

    if (mode === 'off') {
      label = 'Écran : désactivé';
      hint = 'Toucher pour réactiver le maintien de l’écran.';
    } else if (!visible()) {
      label = 'Écran : en pause';
      hint = 'Le maintien reprendra au retour sur cette fiche.';
    } else if (mode === 'native' && lock && !lock.released) {
      label = 'Écran : verrou natif';
      hint = 'Verrou accordé par le navigateur. Toucher pour essayer le secours.';
    } else if (mode === 'native' && nativePending) {
      label = 'Écran : verrou en cours…';
      hint = 'Toucher pour passer directement au secours.';
    } else if (mode === 'fallback' && videoPending) {
      label = 'Écran : secours en cours…';
      hint = 'Toucher pour arrêter la tentative.';
    } else if (mode === 'fallback' && video && !video.paused && !video.error && !videoError) {
      label = 'Écran : secours en lecture';
      hint = 'Vidéo silencieuse en lecture. Le blocage reste dépendant du système. Toucher pour arrêter.';
    } else if (mode === 'fallback' && videoError) {
      label = 'Écran : secours refusé';
      hint = 'Opera n’a pas lancé la lecture. Toucher pour réessayer.';
    } else {
      label = 'Écran : activer le secours';
      hint = 'Toucher pour lancer la solution de secours.';
    }

    button.textContent = label;
    button.title = hint;
  }

  function getVideo() {
    if (video) return video;

    // Vidéo avec piste audio silencieuse : pas de son audible.
    // La lecture n’est pas déclarée muette, car Chromium peut alors
    // ignorer les vidéos miniatures pour le maintien de l’écran.
    const sources = [
      ['video/mp4',
        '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' +
        'AAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQA' +
        'AAAEAAAABAAAAAQAAAAEAAAABAAAADxzdGNvAAAAAAAAAAsAAAezAAALHAAAC0gAAAt1AAAL3wAADEAAAAxsAAAMuQAADOYAAA0P' +
        'AAANWQAAABpzZ3BkAQAAAHJvbGwAAAACAAAAAf//AAAAHHNiZ3AAAAAAcm9sbAAAAAEAAABYAAAAAQAAAGF1ZHRhAAAAWW1ldGEA' +
        'AAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALGlsc3QAAAAkqXRvbwAAABxkYXRhAAAAAQAAAABMYXZmNjEu' +
        'Ny4xMDMAAAAIZnJlZQAABdJtZGF03gIATGF2YzYxLjE5LjEwMQACMEAOAAACcAYF//9s3EXpvebZSLeWLNgg2SPu73gyNjQgLSBj' +
        'b3JlIDE2NCByMzEwOCAzMWUxOWY5IC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAyMyAtIGh0dHA6' +
        'Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTAgcmVmPTMgZGVibG9jaz0xOjA6MCBhbmFseXNl' +
        'PTB4MToweDExMSBtZT1oZXggc3VibWU9NyBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0xIG1lX3JhbmdlPTE2IGNo' +
        'cm9tYV9tZT0xIHRyZWxsaXM9MSA4eDhkY3Q9MCBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEgY2hyb21hX3FwX29m' +
        'ZnNldD0tMiB0aHJlYWRzPTEgbG9va2FoZWFkX3RocmVhZHM9MSBzbGljZWRfdGhyZWFkcz0wIG5yPTAgZGVjaW1hdGU9MSBpbnRl' +
        'cmxhY2VkPTAgYmx1cmF5X2NvbXBhdD0wIGNvbnN0cmFpbmVkX2ludHJhPTAgYmZyYW1lcz0wIHdlaWdodHA9MCBrZXlpbnQ9MjUw' +
        'IGtleWludF9taW49NSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTQwIHJjPWNyZiBtYnRyZWU9MSBj' +
        'cmY9MjMuMCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAANxl' +
        'iIR/EMVYGBC/AEU2GQgAAgB1qLLIsoAAlBeikoYRTeF9c//FQh2QC6BocAxYCq1eMkgZjHCa+9/M4QlOLinYvoNaVx36WJnyGPMX' +
        'AZ/9gRDbpadsGnxVP+skGmFGeT6Xker1uF8cFUxYzJ6vUAHxnMRTwf3v98sA8cx25wBK7/74MACAAIDSGGAAIAIEAMgAbsMo0SpR' +
        'fDHFRBoCZi0UCuJ9gyRtxAB2U391oAKCxx0CrVp7uACNGuaE2ZwRyBLhMHiE6WTpoTuRNYUCEXQ5/9gA5SYtHwXCdD/9ARggBwEY' +
        'IAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHAAAABEGaOeoBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcA' +
        'AAAFQZpUeoABGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwAAAEZBmmP+FpMAXQHjgBGgytX8CUI2V6vhAAHQFa0LNgBP' +
        'AANvSABwPsnwdiCQjCQhDikJ4AHjwpPIIQ3jJI/fB99bY/eVXcOAARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAH' +
        'AAAAOUGagXqvD9ZPwJQmRvV/Bj4QAIvpCIkYACkiE2IYc9nIHh289ObIvX3gAT7bZmIT70gvFY+N/em0uAEYIAcBGCAHARggBwEY' +
        'IAcBGCAHARggBwEYIAcBGCAHARggBwAAAARBmqF1ARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcAAAApQZrAn+FsCgPJ' +
        'S8AjFdOXvhCflEAOCF5E+7QbFb3Het+AIr747H0GCHgBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcAAAAFQZrg' +
        'nUABGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwAAAAVBmwBHUAEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcBGCAH' +
        'ARggBwAAACJBmyBX+FvAucqXgK2nVBr3wBWfpT/A44Z/vvjwlw4r9hrAARggBwEYIAcBGCAHARggBwEYIAcBGCAHARggBwEYIAcB' +
        'GCAH'],
      ['video/webm',
        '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']
    ];

    video = document.createElement('video');
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
    video.playsInline = true;
    video.loop = true;
    video.preload = 'auto';
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.setAttribute('aria-hidden', 'true');
    video.tabIndex = -1;
    video.style.cssText = 'position:fixed;bottom:0;left:0;width:1px;height:1px;opacity:.01;pointer-events:none;';

    for (const [type, data] of sources) {
      const source = document.createElement('source');
      source.type = type;
      source.src = 'data:' + type + ';base64,' + data;
      video.append(source);
    }

    for (const event of ['playing', 'pause', 'error', 'ended']) {
      video.addEventListener(event, updateStatus);
    }

    document.body.append(video);
    return video;
  }

  function releaseNative() {
    if (!lock) return;
    const previous = lock;
    lock = null;
    if (!previous.released) previous.release().catch(() => {});
  }

  function stopVideo() {
    if (video) video.pause();
  }

  function suspend() {
    generation++;
    nativePending = false;
    videoPending = false;
    releaseNative();
    stopVideo();
    updateStatus();
  }

  async function startVideo() {
    if (!visible() || mode !== 'fallback' || videoPending) return;

    const player = getVideo();
    if (!player.paused && !player.error && !videoError) {
      updateStatus();
      return;
    }

    const current = generation;
    videoPending = true;
    videoError = false;
    updateStatus();

    try {
      // Appel direct : conserve le geste utilisateur quand il est requis.
      await player.play();
      if (!visible() || mode !== 'fallback') player.pause();
    } catch (error) {
      if (current === generation) videoError = true;
    } finally {
      if (current === generation) {
        videoPending = false;
        updateStatus();
      }
    }
  }

  async function startNative() {
    if (!visible() || mode !== 'native' || nativePending || (lock && !lock.released)) return;

    const current = generation;
    nativePending = true;
    updateStatus();

    try {
      const next = await navigator.wakeLock.request('screen');
      if (current !== generation || !visible() || mode !== 'native') {
        if (!next.released) await next.release();
        return;
      }

      if (next.released) {
        mode = 'fallback';
        return;
      }

      lock = next;
      next.addEventListener('release', () => {
        if (lock !== next) return;
        lock = null;
        if (visible() && mode === 'native') {
          mode = 'fallback';
        }
        updateStatus();
      });
    } catch (error) {
      if (current === generation) mode = 'fallback';
    } finally {
      if (current === generation) {
        nativePending = false;
        updateStatus();
      }
    }
  }

  function resume() {
    if (!visible()) return;
    if (mode === 'native') startNative();
    else if (mode === 'fallback') startVideo();
    else updateStatus();
  }

  function switchMode(nextMode) {
    mode = nextMode;
    suspend();
    resume();
  }

  button.addEventListener('click', () => {
    if (mode === 'native') {
      try {
        sessionStorage.setItem('recettes-wake-fallback', '1');
      } catch (error) {}
      switchMode('fallback');
    } else if (mode === 'off') {
      // Repartir du verrou natif lorsqu’il existe.
      try {
        sessionStorage.removeItem('recettes-wake-fallback');
      } catch (error) {}
      switchMode(nativeAvailable ? 'native' : 'fallback');
    } else if (videoPending || (video && !video.paused && !videoError)) {
      switchMode('off');
    } else {
      // Une lecture initiale peut être bloquée sans geste utilisateur.
      try {
        sessionStorage.setItem('recettes-wake-fallback', '1');
      } catch (error) {}
      startVideo();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (visible()) resume();
    else suspend();
  });

  window.addEventListener('pagehide', () => {
    active = false;
    suspend();
  });

  window.addEventListener('pageshow', () => {
    active = true;
    resume();
  });

  updateStatus();
  resume();
})();

// Quitter la saisie et afficher les résultats avec Entrée.
;(()=>{
  const search=document.querySelector('#search');
  if(!search)return;
  search.setAttribute('enterkeyhint','search');
  search.addEventListener('keydown',e=>{
    if(e.key==='Enter' && !e.isComposing){
      e.preventDefault();
      search.blur();
      document.querySelector('#catalogue')?.scrollIntoView({block:'start'});
    }
  });
})();

// Titre commun à toutes les pages.
;(() => {
  const siteTitle = 'Les recettes à TOTO ! 😋';
  const headerLink = document.querySelector('header a');

  if (headerLink) {
    const version = headerLink.textContent.match(/V\d+\.\d+\.\d+/i);
    const small = headerLink.querySelector('small');
    headerLink.textContent = siteTitle;
    if (small) headerLink.append(' ', small);
    else if (version) headerLink.append(' ' + version[0]);
  }

  if (document.querySelector('#catalogue')) {
    const heading = document.querySelector('main h1');
    if (heading) heading.textContent = siteTitle;
    document.title = siteTitle;
  }
})();
