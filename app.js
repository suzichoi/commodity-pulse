/**
 * Commodity Pulse Tracker - Application Controller
 */

let appState = {
  data: null,
  currency: 'USD', // 'USD' or 'KRW'
  selectedItemId: 'cocoa',
  selectedRange: '7D',
  activeCategory: 'all',
  searchQuery: '',
  cardFilter: 'featured', // 'featured' (주요 품목), 'gainers' (상승), 'losers' (하락)
  newsLang: 'KR',
  chartInstance: null
};

// Fallback seed data in case file:// CORS restricts fetch
const FALLBACK_DATA = {
  "fetch_status": "error",
  "last_updated": "2026-12-04 00:28:55",
  "weekly_report": {
    "title": "[2026 Week 49 Report]",
    "week_number": 49,
    "week_date_range": "2026.11.30 ~ 2026.12.04",
    "weekly_price_title": "[W49 주요품목가격]",
    "date": "2026.12.04",
    "report_date": "2026.12.04, 00:28",
    "top_gainer": "팜유 : $1,063.75 (▲2.41%)",
    "top_loser": "GDT 버터 : $3,946.00 (▼6.16%)",
    "weekly_price_list": [
      "코코아 : $5,335.00 (▼2.16%)",
      "아라비카 커피 : $5,984.44 (▼0.60%)",
      "로부스타 커피 : $2,796.00 (▼2.03%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,063.75 (▲0.71%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "other_commodities": [
      "코코아 : $5,335.00 (▼2.16%)",
      "아라비카 커피 : $5,984.44 (▼0.60%)",
      "로부스타 커피 : $2,796.00 (▼2.03%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,063.75 (▲0.71%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "fx_usd": "1,320.98원 (▼6.50원)",
    "fx_eur": "1,428.60원 (▼11.28원)",
    "news_category": "오늘의 주요 헤드라인",
    "news_title": "인니 “팜유 가격 결정자 되겠다”… 말레이 아성에 도전장"
  },
  "daily_briefing": {
    "title": "[2026 Week 49 Report]",
    "week_number": 49,
    "week_date_range": "2026.11.30 ~ 2026.12.04",
    "weekly_price_title": "[W49 주요품목가격]",
    "date": "2026.12.04",
    "report_date": "2026.12.04, 00:28",
    "top_gainer": "팜유 : $1,063.75 (▲2.41%)",
    "top_loser": "GDT 버터 : $3,946.00 (▼6.16%)",
    "weekly_price_list": [
      "코코아 : $5,335.00 (▼2.16%)",
      "아라비카 커피 : $5,984.44 (▼0.60%)",
      "로부스타 커피 : $2,796.00 (▼2.03%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,063.75 (▲0.71%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "other_commodities": [
      "코코아 : $5,335.00 (▼2.16%)",
      "아라비카 커피 : $5,984.44 (▼0.60%)",
      "로부스타 커피 : $2,796.00 (▼2.03%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,063.75 (▲0.71%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "fx_usd": "1,320.98원 (▼6.50원)",
    "fx_eur": "1,428.60원 (▼11.28원)",
    "news_category": "오늘의 주요 헤드라인",
    "news_title": "인니 “팜유 가격 결정자 되겠다”… 말레이 아성에 도전장"
  },
  "lastUpdated": "2026-12-04T00:28:55.144506+09:00",
  "usdKrwRate": 1320.47,
  "eurKrwRate": 1428.6,
  "marketStatus": "OPEN",
  "items": [
    {
      "id": "cocoa",
      "nameKr": "코코아 (Cocoa)",
      "nameEn": "Cocoa Futures",
      "symbol": "CC=F",
      "exchange": "ICE Futures US",
      "exchangeUrl": "https://www.ice.com/products/Futures-Options/Agricultural/Cocoa",
      "category": "beverage",
      "categoryKr": "음료 & 커피",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "서아프리카(가나, 코트디부아르) 기후 변화 및 질병 영향으로 유례없는 변동성을 보이는 핵심 원자재",
      "newsKeywords": "Cocoa price market news",
      "naverQuery": "코코아 가격",
      "guide": {
        "definition": "코트디부아르·가나 등 서아프리카산 카카오두 기준, 미국 ICE 거래소 선물 가격",
        "correlation": "글로벌 가공사·제과업체의 원료 매입 단가 기준\n선물 급등 시 6개월~1년 시차를 두고 수입 현물가 및 제품가에 직접 반영",
        "factors": [
          "서아프리카 가뭄 및 병충해(CSSVD) 발생 여부",
          "코트디부아르·가나 정부의 수매가(LID) 정책",
          "글로벌 가공업체 분쇄량(Grindings) 지표 및 완제품 소비 수요"
        ]
      },
      "price": 5335.0,
      "change": 11.0,
      "changePercent": 0.21,
      "high52w": 6675.0,
      "low52w": 2798.0,
      "high24h": 5497.0,
      "low24h": 5294.0,
      "high7d": 5385.0,
      "low7d": 5074.0,
      "high1m": 5456.0,
      "low1m": 4742.0,
      "volume": 11404,
      "sparkline": [
        5281.0,
        5302.0,
        5385.0,
        5074.0,
        5097.0,
        5324.0,
        5335.0
      ],
      "history": {
        "1D": [
          {
            "time": "09:00",
            "price": 5302.99
          },
          {
            "time": "11:00",
            "price": 5313.66
          },
          {
            "time": "13:00",
            "price": 5324.33
          },
          {
            "time": "00:28",
            "price": 5335.0
          }
        ],
        "7D": [
          {
            "date": "11-24",
            "price": 5281.0
          },
          {
            "date": "11-25",
            "price": 5302.0
          },
          {
            "date": "11-27",
            "price": 5385.0
          },
          {
            "date": "11-30",
            "price": 5074.0
          },
          {
            "date": "12-01",
            "price": 5097.0
          },
          {
            "date": "12-02",
            "price": 5324.0
          },
          {
            "date": "12-03",
            "price": 5335.0
          }
        ],
        "1M": [
          {
            "date": "11-03",
            "price": 5414.0
          },
          {
            "date": "11-04",
            "price": 5456.0
          },
          {
            "date": "11-05",
            "price": 5181.0
          },
          {
            "date": "11-06",
            "price": 5155.0
          },
          {
            "date": "11-09",
            "price": 5004.0
          },
          {
            "date": "11-10",
            "price": 4742.0
          },
          {
            "date": "11-11",
            "price": 4907.0
          },
          {
            "date": "11-12",
            "price": 5066.0
          },
          {
            "date": "11-13",
            "price": 5119.0
          },
          {
            "date": "11-16",
            "price": 5042.0
          },
          {
            "date": "11-17",
            "price": 5030.0
          },
          {
            "date": "11-18",
            "price": 4847.0
          },
          {
            "date": "11-19",
            "price": 5063.0
          },
          {
            "date": "11-20",
            "price": 5125.0
          },
          {
            "date": "11-23",
            "price": 5186.0
          },
          {
            "date": "11-24",
            "price": 5281.0
          },
          {
            "date": "11-25",
            "price": 5302.0
          },
          {
            "date": "11-27",
            "price": 5385.0
          },
          {
            "date": "11-30",
            "price": 5074.0
          },
          {
            "date": "12-01",
            "price": 5097.0
          },
          {
            "date": "12-02",
            "price": 5324.0
          },
          {
            "date": "12-03",
            "price": 5335.0
          }
        ],
        "1Y": [
          {
            "date": "2026-01",
            "price": 4165.0
          },
          {
            "date": "2026-04",
            "price": 3494.0
          },
          {
            "date": "2026-05",
            "price": 3923.0
          },
          {
            "date": "2026-06",
            "price": 5002.0
          },
          {
            "date": "2026-07",
            "price": 5397.0
          },
          {
            "date": "2026-08",
            "price": 6650.0
          },
          {
            "date": "2026-09",
            "price": 5367.0
          },
          {
            "date": "2026-10",
            "price": 5453.0
          },
          {
            "date": "2026-12",
            "price": 5324.0
          },
          {
            "date": "2026-12",
            "price": 5335.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Cocoa Prices Rally on Crop Concerns and Reduced Ivory Coast Shipments - Barchart.com",
          "source": "Barchart.com",
          "link": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNZ3I1SE0zRUxxMFItS3BWNVNKZno3TXJYSDZTSVM1LTNxcHdncFVtMC1EQ1BIb293NWV4RU9ZeGtoN2hQdmcxdG1jZnVkMTdOcUZzT2xWSGpVOW52YS1LRmNQSVNLNTZMRWZ2dEFHakZDV2JxZkdaTHdxcHVJV19SYW01ak05MDk5M21qdXRLbjhvZHNvN25DaUZpN2taRF9PX0lQb3ZYdlB5Y1Y5X0RoemlFUQ?oc=5",
          "date": "12-03 02:06"
        },
        {
          "title": "Cocoa Prices Rally on Crop Concerns and Reduced Ivory Coast Shipments - Yahoo Finance",
          "source": "Yahoo Finance",
          "link": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPZEU0TVhpclNUV0xUNHZxMmJPM1Z2Rnh2MGdpRV9YM0VzT2xNUmYxSlFaekhPT3h6ajVaMzQ5UVVBcWdwd0NtSUF3TDhKNjBKLXQ0dFhyUmNCc0NhdWVHTU9IYnFwQ1VBaHh2emFPdmx6ZjNYdGttcUV5V0UzUGsxVkNkTnlfYl9ZVXN2b2JaRTZoT3hmY1lhcFA0enJTbHFsMHhBaw?oc=5",
          "date": "12-03 02:06"
        },
        {
          "title": "Valentine's Day shoppers face soaring chocolate prices - ABC News - Breaking News, Latest News and Videos",
          "source": "ABC News - Breaking News, Latest News and Videos",
          "link": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOdHk5UVN1QjBrajdlbmpya0g4VjJfQ3BxLTM2X1hsem5lUG5TRVJlVEpTaEZGOUxwRkFIR3UwdDFzaGdUaWxyeGd6STZNX0FYa0tfT0ZjdmpCTlMtcldyMVU5anFsaExRUnFsZ0ZOTlA4S1FjdDdyNW5kc2FpZTRpSGpnSG12NkFRWVQ4WU93YzVnNURVREZ0dUtpYTZLNU96ZlNr0gGoAUFVX3lxTE1iZmtJbWlEVTNqRlYwU3pDeTFoVnNRbGZhM0JaaGhzZGo0VXd5eHM4dzJFZF81V0ZZMVNycml2ZWlkdmhKeXFhbS1GclJPLXZTelA2RDZRek1SeXlSb185OW52TU9ySVR5SnRSa2xPZThNTTNlQ3QxaUV0Zy1TVldMTUZFM083N0tOdi15VXFNYy0zTnhVWGE0dFprTXV3SkViZHUyWG94MQ?oc=5",
          "date": "12-02 15:14"
        },
        {
          "title": "Cocoa and Cotton Prices Rise: What Is Behind the Move - Admirals",
          "source": "Admirals",
          "link": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBvU2dZTFlyX2ppTjdZYUVyOU9JQTNpaEVRVW1kYUs5Q0FwWHVtaTg0VlpOQjVEUG92VFJ1cE9mdlQ4SVU2OVhsN3RDQ3FFZlZHT3BGOUlXOUVLTGtUOEdlaGlsUDNIYUFEOUtIdTNFS2c0blhxS3hNZUkweUZOOFk?oc=5",
          "date": "12-03 21:39"
        }
      ],
      "newsKr": [
        {
          "title": "오늘 12월 3일 농산물: 커피 가격 다시 상승 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMikwFBVV95cUxNSk8zRU8zMnhKc3hfZm5kUmFOVjBkS0s5czc2NWhyMDkyQk5EQ2FTbjV0dm9EWGp5MHpxX2VsZnVyOWNzZ0VuT2tydENvaGtDZGZEYXJRaFlZRWJYR0xFVF9CSDNwX3FBcTFUZEN6MGVoa0hFcWlxMVhmWm5KR1lJZEsySUcwaFFzSzJIYWtGVUJjbVk?oc=5",
          "date": "12-03 18:50"
        },
        {
          "title": "대규모 카카오 농장에 부가가치를 더합니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxORzF5RE5vcWhfWlR6OUFRRkdWWGYtUDcwVzRHQVpSVDF2X0F6UFhlNGZFZmpORjVkUkdJekREZUpHdnFKR2tiancxYmRGM2JMVkFsQy1YTlI5VEF1YkpnV19HMmJldVc2cjNjYlFaY3ZQaEJlZE5vZllmR0NZQ2xOeQ?oc=5",
          "date": "12-01 10:42"
        },
        {
          "title": "알칼리 처리 코코아 분말 시장 2035년 전망: 균일한 색상·용해성 수요가 성장 견인 - 뉴스 및 통계 - IndexBox",
          "source": "IndexBox",
          "link": "https://news.google.com/rss/articles/CBMi5gFBVV95cUxQaGVWTGptTlNsanJoUGQ0NWJtelVsVkFNel9IYWFOVTlaWFNsZi1FcWl4dVZZdFJWWFJGNElkYlZjYXdHWkp1WHVzQVNzb0ZYZEpZUlpUX1F2bUgyR0p0ZjNXSi1EcjF6a0ZWVk5UeTVWWElSZGM2LTZSMWktbzZSdlpwbFVCSWtDVUdFLTY3bGt1R2NDYzZZUzBMYURVY2htVEl2ajRHTXIwWjJ1TjRZeXo0QksxVEFQbGw5dGdUR2NUTEdYZko5VHZSUVRmeEhxUWhud3QwYjFWaW1ZZkRyYkxzUVpLUQ?oc=5",
          "date": "12-01 04:41"
        },
        {
          "title": "상품 시장이 하락세로 돌아섰다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE11bndyZE12cV9QbFlZOWU2Wk13OUVRNy1SVWtpaWJQeHA4cEhNcW9DV3pjdFhRTUhuVUJ5MHFNRk9kc0ZRTG55NHJ2ajlfZW5tZzU4ZkdCOS1CLVFrRWtDeUhBLVVuMGtQTEw4?oc=5",
          "date": "12-01 15:41"
        }
      ]
    },
    {
      "id": "arabica",
      "nameKr": "아라비카 커피 (Arabica)",
      "nameEn": "Coffee C (Arabica)",
      "symbol": "KC=F",
      "exchange": "ICE Futures US",
      "exchangeUrl": "https://www.ice.com/products/Futures-Options/Agricultural/Coffee-C",
      "category": "beverage",
      "categoryKr": "음료 & 커피",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "브라질 가뭄 및 한파 우려와 글로벌 수프라 서플라이 체인 수급 동향에 민감하게 반응하는 프리미엄 원두",
      "newsKeywords": "Arabica coffee price market news",
      "naverQuery": "아라비카 커피 가격",
      "guide": {
        "definition": "브라질·콜롬비아 등 고지대 생산 스페셜티·원두커피용 품종, 미국 ICE 거래소 선물 가격",
        "correlation": "국제 원두 거래의 핵심 벤치마크\n수입 현물가는 선물 가격에 산지 프리미엄(Diff) 합산하여 결정",
        "factors": [
          "브라질 개화기 가뭄 및 결빙(서리) 피해",
          "브라질 헤알화 환율 변동에 따른 농가 출하량 조절",
          "유럽 삼림벌채방지법(EUDR) 등 글로벌 규제 이슈"
        ]
      },
      "price": 5984.44,
      "change": 24.25,
      "changePercent": 0.41,
      "high52w": 9063.19,
      "low52w": 5350.61,
      "high24h": 6014.2,
      "low24h": 5832.32,
      "high7d": 6191.68,
      "low7d": 5891.85,
      "high1m": 6318.44,
      "low1m": 5891.85,
      "volume": 7386,
      "sparkline": [
        5920.51,
        6077.04,
        6191.68,
        6012.0,
        5891.85,
        5960.19,
        5984.44
      ],
      "history": {
        "1D": [
          {
            "time": "09:00",
            "price": 5948.53
          },
          {
            "time": "11:00",
            "price": 5960.5
          },
          {
            "time": "13:00",
            "price": 5972.47
          },
          {
            "time": "00:28",
            "price": 5984.44
          }
        ],
        "7D": [
          {
            "date": "11-24",
            "price": 5920.51
          },
          {
            "date": "11-25",
            "price": 6077.04
          },
          {
            "date": "11-27",
            "price": 6191.68
          },
          {
            "date": "11-30",
            "price": 6012.0
          },
          {
            "date": "12-01",
            "price": 5891.85
          },
          {
            "date": "12-02",
            "price": 5960.19
          },
          {
            "date": "12-03",
            "price": 5984.44
          }
        ],
        "1M": [
          {
            "date": "11-03",
            "price": 6260.02
          },
          {
            "date": "11-04",
            "price": 6167.42
          },
          {
            "date": "11-05",
            "price": 6110.1
          },
          {
            "date": "11-06",
            "price": 6172.94
          },
          {
            "date": "11-09",
            "price": 6031.84
          },
          {
            "date": "11-10",
            "price": 5983.34
          },
          {
            "date": "11-11",
            "price": 5930.43
          },
          {
            "date": "11-12",
            "price": 6177.35
          },
          {
            "date": "11-13",
            "price": 6143.17
          },
          {
            "date": "11-16",
            "price": 6188.37
          },
          {
            "date": "11-17",
            "price": 6318.44
          },
          {
            "date": "11-18",
            "price": 6193.88
          },
          {
            "date": "11-19",
            "price": 6218.13
          },
          {
            "date": "11-20",
            "price": 6059.4
          },
          {
            "date": "11-23",
            "price": 6048.37
          },
          {
            "date": "11-24",
            "price": 5920.51
          },
          {
            "date": "11-25",
            "price": 6077.04
          },
          {
            "date": "11-27",
            "price": 6191.68
          },
          {
            "date": "11-30",
            "price": 6012.0
          },
          {
            "date": "12-01",
            "price": 5891.85
          },
          {
            "date": "12-02",
            "price": 5960.19
          },
          {
            "date": "12-03",
            "price": 5984.44
          }
        ],
        "1Y": [
          {
            "date": "2026-01",
            "price": 7324.85
          },
          {
            "date": "2026-04",
            "price": 6633.7
          },
          {
            "date": "2026-05",
            "price": 5855.47
          },
          {
            "date": "2026-06",
            "price": 6860.78
          },
          {
            "date": "2026-07",
            "price": 7321.54
          },
          {
            "date": "2026-08",
            "price": 7581.69
          },
          {
            "date": "2026-09",
            "price": 6408.83
          },
          {
            "date": "2026-10",
            "price": 6331.67
          },
          {
            "date": "2026-12",
            "price": 5960.19
          },
          {
            "date": "2026-12",
            "price": 5984.44
          }
        ]
      },
      "newsEn": [
        {
          "title": "Climate Change Could Oversee a Decline in Coffee Prices and Overall Coffee Quality - CoffeeTalk Magazine",
          "source": "CoffeeTalk Magazine",
          "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1Cc0x6SFBQeDhzMGJ0YmVhU2h0Ykx0NU01WERBUWc1QmZFOW1hazBPTWN5YkttYVhNU2k1dHN1dnM2Zk5RMjZEQkczdGJqOWNWdUZKem5SaVRsOC1Vbzd5THNqTHhxQ2cxUWc?oc=5",
          "date": "12-03 05:49"
        },
        {
          "title": "Signs of Adequate Supply Weigh on Arabica Coffee Prices - Barchart.com",
          "source": "Barchart.com",
          "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNckRkazFSRE9GSm5fVk44U2lYeWUxX2ZpVW50WWs5cnpGNHh1X3Z5Q1FMYS1oTm9hR0RwQkpNYU9ScUNyNDJBZ0lWa3FMTDVtZHZTME1uREJjVGU5N2hPYm5YemM1dDJHTWl1R2RMRkR3M0hDSTdGaU1xZnJHUllucHlkc2VKaEFPZ1JvXzlrWXY5MHlNR2VUbXpEbHItZE0y?oc=5",
          "date": "12-01 01:45"
        },
        {
          "title": "Climate Change Could Cut Coffee Quality and Value, Study of Guatemalan Farms Finds - Nature World News",
          "source": "Nature World News",
          "link": "https://news.google.com/rss/articles/CBMizwFBVV95cUxPa1R4R09rN1pEaHpsdy1uR19sLWNwMGhaRTNJZld3d01tSUg2Qm80TUhsQ19tc1d1cnVYX3ZiV2Eza1JuSUkxcXZ1akpPMFhibUNnOFg4QjNpNjI4Mmc1ZmVHM2xDcmJQYk5WVENjbks2WHBidjlJbkdDSkRRVkdDXzlrZ0ktNDVsTTN6MmtMdW9LemQ1NmJrMDl4SlRHdll2aFJackU2NVFHaHlxVzdrWGZTdnNTd0VzcEVtTTUzcUxhbVVXQ3dVbVJpWGJQdnc?oc=5",
          "date": "12-03 03:59"
        },
        {
          "title": "Sugar and coffee prices fall while cocoa edges higher - The Economic Times",
          "source": "The Economic Times",
          "link": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxOYVNVQUxuc0V1eEh1QzJLRWlMOV9jZ1VqZy1PLXR6TlNfdTdUWWtlcWRvSko1VVJlOFFWekItWjZXRjAySEg1ZDRNVU9NNzB2RENZOU1ja3AydWdCX0VzZWVIalVkWDlhSDU0d1VuQk5xdnpGUS1iY0tvbk10c0VuTXFrVHVTZVZJNW1xNTVyWlhDdmF0elFTM295V0FtbEc1RWo4Zy1PX0p0TkFMeThMRnZwOXZqTlNfTTlXQU5QZ08zWHhBM2g5REhLeG9uZkhpM05kdU14SdIB3AFBVV95cUxQd2JYUkVETXAwZWQydTZlbDJZZHR6bnloRFc4VklTanVybV90YWUzMmFPckkwQUJISGdqbVZuY0RRYk91RUVVWjNKQmliNVJQajBmVnBwcURDdjNqNVcxYUQxcy1IZ2ZyaGJCdEhrbXNJNEZ0ZEhMeG9Yc0FpaFdaaXk3QndQSHg2RjRqY3lYQUg4akRJcGdMelMyMEoyd3IwTE9hRmxoelozZHNFSUhKSDQ1WTRtb0UyYWItbnJ6ZFp3dEFZeG54enBWY0QzYUFaZU5JUmFtaGtndkN5?oc=5",
          "date": "12-02 14:11"
        }
      ],
      "newsKr": [
        {
          "title": "오늘(12월 3일) 커피 가격: 세계 시장 가격이 다시 상승했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPbG5Vek9nbFQ2YXB1X1JjOGVhNkV5Z2RGUy1od2RZQmZiRGdSZWVzSkhEanZkU083MTRqbmNlRW04UnR4dU1JenpWTTFmVkxmTUhpRkxYNDU2bDc5b3R2aFJ6RnVYU3ZsbUF4dmVwcmJnRnAxUXJYdFo2OGI5cFlOMHI4d0dFclJ4ZFE?oc=5",
          "date": "12-03 17:49"
        },
        {
          "title": "오늘(12월 3일) 커피 가격 인상은 지속될까요? 후추 가격도 계속 오르고 있고, 중국 자동차는 저가 경쟁만으로는 세계와 경쟁할 수 없을 겁니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMi5wFBVV95cUxNc2xrQjJ4QWoxUTQ5S1ktTnZ2RHhsdEduUnUxa0dvaTJxQlcySnd1RjRqVXV2Z0RPOFRneXhMOXE2UVBndWNzMlJXZ2tnNU1ORjNQN05KVzVKTWE5Rk43T0ktMTBrbHpYa2k5OTdsUVNFV3RMTVl0YTBGV1h3S3JYVzIxWTRYdm84TzNWTk1QeklFZVdnRDJ6cXRMUzdQUUs0TzBJdmNZX3h3TnNtcGJ4eWpOcW5LcXBTemJPQVZyVG8zZ3VyN0VTQkpxbnp4QjRjUkxUblNUOXdRZEU1OXgzRVF0ejY4Tjg?oc=5",
          "date": "12-03 16:06"
        },
        {
          "title": "커피 가격 일제히 폭락, 공급 압력 증가 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNTFFQblFJeGEwRDhoR3dScGVVeFZGUGZJYVBWbjNxNHdhRDdlanFraE02NF8wcDFYcUctbjBQQ29iZ3YwZk1hTVh1VUM0dEt3WjRia1lEOEh5YXRkeGxvS3RLOUZ5TWFpRVUxanZ5Sl9yM2pNNWVwTkhKX2Q5ZGExZGI4cUJYTGV4S292R2M5SHlhQjBEcVNUVW92RV9iVi05YUE?oc=5",
          "date": "12-02 19:24"
        },
        {
          "title": "오늘(12월 2일) 커피 가격: 아라비카 재고 증가로 시장에 압력이 가해지고 있습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNa1JfMWFUSnBvaEFDb2NxUzhIRlhZenFJODU0b0Nrak1mejdCSmlGYnhZSS1CclVZN0NDa2dRamhsX3RxSWFaUnJuSTlkQnNnYVZROHZUdm8yMjZXS1JrY0FFMzNadjFXREotV1hrZktneGRxY1NXRTJkcklNN19iU0ZhcHlZaE5DdlZ0UzBFZkdGTG56MWhhNDNnT09RczlmZEE?oc=5",
          "date": "12-02 19:56"
        }
      ],
      "original_price_lb": 271.45
    },
    {
      "id": "robusta",
      "nameKr": "로부스타 커피 (Robusta)",
      "nameEn": "Robusta Coffee",
      "symbol": "RC=F",
      "exchange": "ICE Europe (London)",
      "exchangeUrl": "https://www.ice.com/products/Futures-Options/Agricultural/Robusta-Coffee",
      "category": "beverage",
      "categoryKr": "음료 & 커피",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "인스턴트 커피 및 에스프레소 블렌드 핵심 원료로 베트남 건기 이상 기후로 가격 급등세 유지",
      "newsKeywords": "Robusta coffee market news",
      "naverQuery": "로부스타 커피 가격",
      "guide": {
        "definition": "베트남·인도네시아 등 저지대 생산 인스턴트·에스프레소용 품종, 런던 ICE Europe 선물 가격",
        "correlation": "글로벌 인스턴트 커피 및 캔커피 제조사의 원가 기준\n직관성 확보를 위해 아라비카(¢/lb)와 달리 톤당 달러($/MT)로 환산 표기\n아라비카 가격 급등 시 대체재 수요 증가로 연동성 강화",
        "factors": [
          "최대 생산국 베트남 기후(가뭄 및 우기 강우량)",
          "산지 농가의 재고 비축 및 출하 속도",
          "수에즈 운하 등 주요 해상 항로 물류 차질"
        ]
      },
      "price": 2796.0,
      "change": -17.0,
      "changePercent": -0.6,
      "high52w": 3322.0,
      "low52w": 2733.0,
      "high24h": 2822.0,
      "low24h": 2733.0,
      "high7d": 3071.0,
      "low7d": 2796.0,
      "high1m": 3270.0,
      "low1m": 2796.0,
      "volume": 12850,
      "sparkline": [
        3071.0,
        3019.0,
        2978.0,
        2881.0,
        2854.0,
        2813.0,
        2796.0
      ],
      "history": {
        "7D": [
          {
            "date": "11-17",
            "price": 3071.0
          },
          {
            "date": "11-18",
            "price": 3019.0
          },
          {
            "date": "11-19",
            "price": 2978.0
          },
          {
            "date": "11-20",
            "price": 2881.0
          },
          {
            "date": "11-23",
            "price": 2854.0
          },
          {
            "date": "11-24",
            "price": 2813.0
          },
          {
            "date": "11-25",
            "price": 2796.0
          }
        ],
        "1M": [
          {
            "date": "10-26",
            "price": 3194.0
          },
          {
            "date": "10-27",
            "price": 3220.0
          },
          {
            "date": "10-28",
            "price": 3199.0
          },
          {
            "date": "10-29",
            "price": 3176.0
          },
          {
            "date": "10-30",
            "price": 3204.0
          },
          {
            "date": "11-02",
            "price": 3241.0
          },
          {
            "date": "11-03",
            "price": 3210.0
          },
          {
            "date": "11-04",
            "price": 3228.0
          },
          {
            "date": "11-05",
            "price": 3241.0
          },
          {
            "date": "11-06",
            "price": 3270.0
          },
          {
            "date": "11-09",
            "price": 3267.0
          },
          {
            "date": "11-10",
            "price": 3250.0
          },
          {
            "date": "11-11",
            "price": 3245.0
          },
          {
            "date": "11-12",
            "price": 3207.0
          },
          {
            "date": "11-13",
            "price": 3196.0
          },
          {
            "date": "11-16",
            "price": 3144.0
          },
          {
            "date": "11-17",
            "price": 3071.0
          },
          {
            "date": "11-18",
            "price": 3019.0
          },
          {
            "date": "11-19",
            "price": 2978.0
          },
          {
            "date": "11-20",
            "price": 2881.0
          },
          {
            "date": "11-23",
            "price": 2854.0
          },
          {
            "date": "11-24",
            "price": 2813.0
          },
          {
            "date": "11-25",
            "price": 2796.0
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 2779.22
          },
          {
            "time": "11:00",
            "price": 2784.82
          },
          {
            "time": "13:00",
            "price": 2790.41
          },
          {
            "time": "00:28",
            "price": 2796.0
          }
        ],
        "1Y": [
          {
            "date": "2025-08",
            "price": 4465.2
          },
          {
            "date": "2025-09",
            "price": 4539.62
          },
          {
            "date": "2025-10",
            "price": 4614.04
          },
          {
            "date": "2025-11",
            "price": 4651.25
          },
          {
            "date": "2025-12",
            "price": 4576.83
          },
          {
            "date": "2026-01",
            "price": 4502.41
          },
          {
            "date": "2026-02",
            "price": 4390.78
          },
          {
            "date": "2026-03",
            "price": 4279.15
          },
          {
            "date": "2026-04",
            "price": 4167.52
          },
          {
            "date": "2026-05",
            "price": 4055.89
          },
          {
            "date": "2026-06",
            "price": 3944.26
          },
          {
            "date": "2026-07",
            "price": 3832.63
          },
          {
            "date": "2026-08",
            "price": 3721.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Grafting Linked to Higher Robusta Coffee Profits in Vietnam Smallholder Survey - Bioengineer.org",
          "source": "Bioengineer.org",
          "link": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOUkh0cUZRQjBXdThTdzlqNXBmUjFCR2I0RVM0aUVJdXVuRkhNTlg2c05CT2tRMUw2UkhPTzhBbVlyb1NYa2V6anhqNFAwZzZMSXg5dVZVTEZYWEpPODB1QWpDWTdiSHNwcXJlVUFENmVrSDlXX1RMVV95ZVlXSHhpS3F6TF9mNk1WcENaYmRVSFBkQU5XWENVc3lVazNxX3YyQU54M0dB?oc=5",
          "date": "12-03 09:20"
        },
        {
          "title": "Coffee futures fall in the first trading session of December as Brazilian specialty Robusta commands $700 per kilo - Comunicaffe International",
          "source": "Comunicaffe International",
          "link": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxNRnRrM1FPUVIzZ2lKOXl1cEZ2YTY0U0dSVjJuMmNQcVhjTDhLTHZkaVdndVE0YmJ6NkJZLXBpTC0tOHpKcFNTMVkxNFBtSmp0Mm5VM0dnNEFWdUhlaWRFMG4xQ3ZnMTJyUTJBcGpLdDJRbHdvNnl0cGZzNjhUcjc0YjNUaVIweldjUDhCSzNFV2ZTSWdhN2JQRHl6Z2JtekNFMGF0NzE3TW96bEZNMzBnVlgzcDdZRl9vMVhnWU1Nc0dqRGF3Z2FubVVtWjByU3NCNnUxUQ?oc=5",
          "date": "12-02 08:55"
        },
        {
          "title": "Coffee Prices Pressured Amid Signs of Abundant Supplies - TradingView",
          "source": "TradingView",
          "link": "https://news.google.com/rss/articles/CBMiswFBVV95cUxQRE1oLThFeDNWaFJEdkpSUGN4NjNXaFN0ZURrdjdSdHo1c2RhZ0YzLWs2VGNtblJDT0NRQ25kZk1JUlRSS0g1em1KLTd5VmNCMzNzeTJSa1VsUkQ3S0lLcG1rMGphMnRLUEh2MnkxOWZEblFFRVpfOU03S0FTMHB2TVYxN2RwaWRXWnpSR3Q2c25vTEF2SE1rSTRaY2FGN3JaMVBoSENGTkFtcDBha3RpbkxiMA?oc=5",
          "date": "12-02 01:43"
        },
        {
          "title": "Coffee Price Vietnam FOB, 1 Dec 2026: EUR 4.52/kg - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMilAFBVV95cUxQQy1XTmc2azlDMDI2T25Vc0szTzZENy1fTERsVWlXSW11X0Y0cDJzMDl5RGlwZm5xUk9LY3F1VjhoTUd5RmRrOVl0dUJqanVQMG5idXBPSVlWN1JmRkZMdkU0MG9TbU1tbWFCYklNTWdKUWJFWUlqMnZRaEVCeUhaOHRiSmdVdDR6Y0RRQ3JWZm1TYms1?oc=5",
          "date": "12-01 16:04"
        }
      ],
      "newsKr": [
        {
          "title": "오늘(12월 3일) 커피 가격: 세계 시장 가격이 다시 상승했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPbG5Vek9nbFQ2YXB1X1JjOGVhNkV5Z2RGUy1od2RZQmZiRGdSZWVzSkhEanZkU083MTRqbmNlRW04UnR4dU1JenpWTTFmVkxmTUhpRkxYNDU2bDc5b3R2aFJ6RnVYU3ZsbUF4dmVwcmJnRnAxUXJYdFo2OGI5cFlOMHI4d0dFclJ4ZFE?oc=5",
          "date": "12-03 17:49"
        },
        {
          "title": "‘세계 2위 커피 생산국’ 베트남, 수확기 공급 증가에 산지가 ‘뚝’…열매값 kg당 1.5만 동 하회 - 인사이드비나",
          "source": "인사이드비나",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9MVTdBdTVRSE5rRGI5cUtYUmdPVy1iUTdZQk1wXzZsSlpaNUV0TFNtZnJqd1h4bXgtdEw4TFZjWlIydEdVT0JMU2V1ZVk0ODhfRVNnM2w5MnBRaDgtOXQ4TnVoa0tOT01KaHBSWg?oc=5",
          "date": "12-01 12:24"
        },
        {
          "title": "오늘(12월 3일) 커피 가격 인상은 지속될까요? 후추 가격도 계속 오르고 있고, 중국 자동차는 저가 경쟁만으로는 세계와 경쟁할 수 없을 겁니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMi5wFBVV95cUxNc2xrQjJ4QWoxUTQ5S1ktTnZ2RHhsdEduUnUxa0dvaTJxQlcySnd1RjRqVXV2Z0RPOFRneXhMOXE2UVBndWNzMlJXZ2tnNU1ORjNQN05KVzVKTWE5Rk43T0ktMTBrbHpYa2k5OTdsUVNFV3RMTVl0YTBGV1h3S3JYVzIxWTRYdm84TzNWTk1QeklFZVdnRDJ6cXRMUzdQUUs0TzBJdmNZX3h3TnNtcGJ4eWpOcW5LcXBTemJPQVZyVG8zZ3VyN0VTQkpxbnp4QjRjUkxUblNUOXdRZEU1OXgzRVF0ejY4Tjg?oc=5",
          "date": "12-03 16:06"
        },
        {
          "title": "2026년 12월 3일 현재 커피 가격: 국내 가격은 전반적으로 하락했으며, 국제 가격 또한 하락했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMinwFBVV95cUxOdHh1VlJUdVZ1LTFLcW5iVlo2bWZMQUl4U0FDUDBGSC1HVkpCTk52QnNKdHJyemlpRG1lakliZUJxZnpwQkd6amNXZGxQUEJmRHNEYXFibmdEUU9yaW83Z0l0UHhqUi03eFUwUy13R0V3eFJnOVJGS2lNVXJHMVF0X1JnbC1DUFhmaTd3dTh6ZzZac29JMTBtZzdJNTJCYms?oc=5",
          "date": "12-03 08:55"
        }
      ]
    },
    {
      "id": "gdt-index",
      "nameKr": "GDT 지수 (Index)",
      "nameEn": "Global Dairy Trade Price Index",
      "symbol": "GDT-INDEX",
      "exchange": "Global Dairy Trade",
      "exchangeUrl": "https://www.globaldairytrade.info/en/product-results/",
      "category": "dairy",
      "categoryKr": "유제품 (GDT Dairy)",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러 (평균)",
      "description": "글로벌 유제품 경매 종합 가중평균 거래가격 및 지수 (GDT Event Weighted Average Price & Index)",
      "newsKeywords": "Global Dairy Trade auction index news",
      "naverQuery": "GDT 지수 유제품",
      "guide": {
        "definition": "뉴질랜드 폰테라(Fonterra) 중심 글로벌 유제품 경매 플랫폼(GDT) 전 품목 가중평균 지표",
        "correlation": "전 세계 유제품 실거래가의 기준 방향성 결정\n2주 단위 경매 체결 결과가 각국 수입 계약 단가에 즉각 반영",
        "factors": [
          "중국 내수 원유 재고 수준 및 수입 수요",
          "뉴질랜드·EU 주요 산지의 산유량 증감",
          "국제 유가 변동에 따른 글로벌 해상 운임"
        ]
      },
      "price": 4020.0,
      "change": -379.32,
      "changePercent": -3.6,
      "high52w": 4399.32,
      "low52w": 3407.56,
      "high24h": 4020.0,
      "low24h": 4020.0,
      "high7d": 4399.32,
      "low7d": 4020.0,
      "high1m": 4399.32,
      "low1m": 3843.07,
      "volume": 36541,
      "sparkline": [
        3864.63,
        3843.07,
        3886.19,
        4053.28,
        4280.74,
        4399.32,
        4020.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-11-17 (Event 416)",
            "price": 4399.32
          },
          {
            "time": "2026-12-01 (Event 417)",
            "price": 4020.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-03",
            "price": 4280.74
          },
          {
            "date": "2026-11-17",
            "price": 4399.32
          },
          {
            "date": "2026-12-01",
            "price": 4020.0
          }
        ],
        "1M": [
          {
            "date": "2026-09-15",
            "price": 3843.07
          },
          {
            "date": "2026-10-06",
            "price": 3886.19
          },
          {
            "date": "2026-10-20",
            "price": 4053.28
          },
          {
            "date": "2026-11-03",
            "price": 4280.74
          },
          {
            "date": "2026-11-17",
            "price": 4399.32
          },
          {
            "date": "2026-12-01",
            "price": 4020.0
          }
        ],
        "1Y": [
          {
            "date": "2025-11-18",
            "price": 3721.26
          },
          {
            "date": "2025-12-02",
            "price": 3626.39
          },
          {
            "date": "2025-12-16",
            "price": 3407.56
          },
          {
            "date": "2026-01-06",
            "price": 3672.75
          },
          {
            "date": "2026-01-20",
            "price": 3718.02
          },
          {
            "date": "2026-02-03",
            "price": 3895.89
          },
          {
            "date": "2026-02-17",
            "price": 3995.07
          },
          {
            "date": "2026-03-03",
            "price": 4164.31
          },
          {
            "date": "2026-03-17",
            "price": 3998.3
          },
          {
            "date": "2026-04-07",
            "price": 3974.59
          },
          {
            "date": "2026-04-21",
            "price": 3951.95
          },
          {
            "date": "2026-05-05",
            "price": 4032.8
          },
          {
            "date": "2026-05-19",
            "price": 4066.22
          },
          {
            "date": "2026-06-02",
            "price": 3880.0
          },
          {
            "date": "2026-06-16",
            "price": 3820.0
          },
          {
            "date": "2026-07-07",
            "price": 3758.0
          },
          {
            "date": "2026-07-21",
            "price": 3815.0
          },
          {
            "date": "2026-08-04",
            "price": 3778.0
          },
          {
            "date": "2026-08-18",
            "price": 3871.1
          },
          {
            "date": "2026-09-01",
            "price": 3864.63
          },
          {
            "date": "2026-09-15",
            "price": 3843.07
          },
          {
            "date": "2026-10-06",
            "price": 3886.19
          },
          {
            "date": "2026-10-20",
            "price": 4053.28
          },
          {
            "date": "2026-11-03",
            "price": 4280.74
          },
          {
            "date": "2026-11-17",
            "price": 4399.32
          },
          {
            "date": "2026-12-01",
            "price": 4020.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "GDT index falls 3.6% as butter and powders decline but cheddar rises - Dairy News Today",
          "source": "Dairy News Today",
          "link": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQUzZrMGZocUpzbVR3TjlKYjBYbU5DY1ZmRW9SMlMyLW43cUxPRzN3Vml5ZkNtUHF5dk9BX29IZDlTTl8zN3hpdlNfcndPY1VsRWhrdGprMUc2VDVNTUZiWTdVRlRFVnhLMnRHVVBqM2ZWZU5mTmNPNDQzVE54UldubFNTVmpyRHN4dkNuVW9uUTVqbGoySTI0d09xZWxPT0dmY0lFalFXRzlYcHZNUVE?oc=5",
          "date": "12-03 09:02"
        },
        {
          "title": "butter prices GDT | Global Dairy Trade Index Falls 3.6% as Butter and Whole Milk Powder Slide - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZGU4OTBGcS1oTWc5aU9WUW1MbU54bmQ2Ml9ybHowN3k3dXQ4SERxOVFiOW1mMGtlb1M0S3hoZnBLZ0JDS2NIVnFoWWVyTkZ4M1Nab3dhRnpjNktJQ29UZWhtRGVqamprY0dWV1RQaXNjR01NZm0zSG45WG94R3lYaVhZczgzZFA2am54cWJWbDF4T3dVLW5aZ0RQRlZJN1la?oc=5",
          "date": "12-02 07:29"
        },
        {
          "title": "Global dairy prices decline by 3.6% - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMiekFVX3lxTE5sejEwT1ZyOVdjS1I4TFFPMnlweTJxUGRVZXJiczZQd3BLcmFGN2FuMGk0b0dHdXhoODU3MDE1eXBYcW5mbXVrNkwtUnlCb1Z6S184VHMyblF1YnQ3VUtBZEtpUlVlWGRvamZjUzYzUk5pUlBkVDZUSl9B?oc=5",
          "date": "12-02 23:34"
        },
        {
          "title": "Global Dairy Trade auction suffers first decline since September - BusinessDesk",
          "source": "BusinessDesk",
          "link": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxPSTh3MWhaWU54bUg0MkFYSkt4TjlOcTMxNGxGRE9PVGVBNDZuT1IwMEVJLVBQbDJlSTZ0dVRsUjlJM3k2Z2ZRbnJoR0dUUjJ5VjRhcjdJTV9lNHFhUFNVcVhIQVg0SUhLZzJBYnNzNm1YeG95NVJSdVVrRDh3bHgya19PaXBmVDdkMjY3eUxVdWdKME5SXzBxSDczTzhheTdjekZuaGl5OHExblhlRHVlaC1PdmhnMjZpRUZSR3hhUjFXVHdqWVJOeDJKdnR5LWR1UUd2Qg?oc=5",
          "date": "12-02 04:20"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 1.3% 떨어지며 연속 하락세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE41QUItcUJ2T3ltdU5VZHM4UHlBSk1NanhVYlRDemJremI0NzNxaE5rdDJGWW1xdHhVV0VQS2ozSVFTYVhLajh4UWtnelRyZjFNcF9VNmQ5TzdGR192YlpTUmJUdHdhVUZtTVBuWQ?oc=5",
          "date": "06-17 16:00"
        },
        {
          "title": "뉴질랜드 달러 가치 하락: 왜 NZD는 RBNZ 금리 압박에도 약세일까? - EBC Financial Group",
          "source": "EBC Financial Group",
          "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5PWTZ4b0NfZDlwckpnTF9yN3RMajUySkE4R1VidUpKaUZDYkVlWHZtYjlTaTFGLXd6VWpYY1pQOENxbkVBNUMwaUpNTjhQdlFKWEE?oc=5",
          "date": "06-12 16:00"
        }
      ]
    },
    {
      "id": "gdt-milk",
      "nameKr": "GDT 전지분유 (WMP)",
      "nameEn": "GDT Whole Milk Powder (WMP)",
      "symbol": "GDT-WMP",
      "exchange": "Global Dairy Trade",
      "exchangeUrl": "https://www.globaldairytrade.info/en/product-results/",
      "category": "dairy",
      "categoryKr": "유제품 (GDT Dairy)",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "글로벌 유제품 가격 벤치마크(뉴질랜드 Fonterra 중심 경매 지수). 격주 화요일 경매 데이터 자동 실시간 연동",
      "newsKeywords": "Global Dairy Trade Whole Milk Powder news",
      "naverQuery": "GDT 전지분유 가격",
      "guide": {
        "definition": "원유에서 수분만 제거한 유지방 함유 분말인 전지분유 - GDT 경매 거래 가격",
        "correlation": "제과·제빵 및 조제분유 수입 현물 계약의 직접적 기준 가격\n국제 유제품 유통 시장 수급 상황 신속 반영",
        "factors": [
          "중국의 전지분유 수입 재개 및 수입량 추이",
          "뉴질랜드 목초지 기후 조건 및 원유 공급량",
          "글로벌 유제품 소비 트렌드"
        ]
      },
      "price": 3855.0,
      "change": -226.0,
      "changePercent": -5.54,
      "high52w": 4081.0,
      "low52w": 3161.0,
      "high24h": 3855.0,
      "low24h": 3855.0,
      "high7d": 4081.0,
      "low7d": 3855.0,
      "high1m": 4081.0,
      "low1m": 3565.0,
      "volume": 28500,
      "sparkline": [
        3585.0,
        3565.0,
        3605.0,
        3760.0,
        3971.0,
        4081.0,
        3855.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-11-17 (Event 416)",
            "price": 4081.0
          },
          {
            "time": "2026-12-01 (Event 417)",
            "price": 3855.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-03",
            "price": 3971.0
          },
          {
            "date": "2026-11-17",
            "price": 4081.0
          },
          {
            "date": "2026-12-01",
            "price": 3855.0
          }
        ],
        "1M": [
          {
            "date": "2026-09-15",
            "price": 3565.0
          },
          {
            "date": "2026-10-06",
            "price": 3605.0
          },
          {
            "date": "2026-10-20",
            "price": 3760.0
          },
          {
            "date": "2026-11-03",
            "price": 3971.0
          },
          {
            "date": "2026-11-17",
            "price": 4081.0
          },
          {
            "date": "2026-12-01",
            "price": 3855.0
          }
        ],
        "1Y": [
          {
            "date": "2025-11-18",
            "price": 3452.0
          },
          {
            "date": "2025-12-02",
            "price": 3364.0
          },
          {
            "date": "2025-12-16",
            "price": 3161.0
          },
          {
            "date": "2026-01-06",
            "price": 3407.0
          },
          {
            "date": "2026-01-20",
            "price": 3449.0
          },
          {
            "date": "2026-02-03",
            "price": 3614.0
          },
          {
            "date": "2026-02-17",
            "price": 3706.0
          },
          {
            "date": "2026-03-03",
            "price": 3863.0
          },
          {
            "date": "2026-03-17",
            "price": 3709.0
          },
          {
            "date": "2026-04-07",
            "price": 3687.0
          },
          {
            "date": "2026-04-21",
            "price": 3666.0
          },
          {
            "date": "2026-05-05",
            "price": 3741.0
          },
          {
            "date": "2026-05-19",
            "price": 3772.0
          },
          {
            "date": "2026-06-02",
            "price": 3706.0
          },
          {
            "date": "2026-06-16",
            "price": 3589.0
          },
          {
            "date": "2026-07-07",
            "price": 3425.0
          },
          {
            "date": "2026-07-21",
            "price": 3486.0
          },
          {
            "date": "2026-08-04",
            "price": 3483.0
          },
          {
            "date": "2026-08-18",
            "price": 3591.0
          },
          {
            "date": "2026-09-01",
            "price": 3585.0
          },
          {
            "date": "2026-09-15",
            "price": 3565.0
          },
          {
            "date": "2026-10-06",
            "price": 3605.0
          },
          {
            "date": "2026-10-20",
            "price": 3760.0
          },
          {
            "date": "2026-11-03",
            "price": 3971.0
          },
          {
            "date": "2026-11-17",
            "price": 4081.0
          },
          {
            "date": "2026-12-01",
            "price": 3855.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "butter prices GDT | Global Dairy Trade Index Falls 3.6% as Butter and Whole Milk Powder Slide - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZGU4OTBGcS1oTWc5aU9WUW1MbU54bmQ2Ml9ybHowN3k3dXQ4SERxOVFiOW1mMGtlb1M0S3hoZnBLZ0JDS2NIVnFoWWVyTkZ4M1Nab3dhRnpjNktJQ29UZWhtRGVqamprY0dWV1RQaXNjR01NZm0zSG45WG94R3lYaVhZczgzZFA2am54cWJWbDF4T3dVLW5aZ0RQRlZJN1la?oc=5",
          "date": "12-02 07:29"
        },
        {
          "title": "GDT index falls 3.6% as butter and powders decline but cheddar rises - Dairy News Today",
          "source": "Dairy News Today",
          "link": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQUzZrMGZocUpzbVR3TjlKYjBYbU5DY1ZmRW9SMlMyLW43cUxPRzN3Vml5ZkNtUHF5dk9BX29IZDlTTl8zN3hpdlNfcndPY1VsRWhrdGprMUc2VDVNTUZiWTdVRlRFVnhLMnRHVVBqM2ZWZU5mTmNPNDQzVE54UldubFNTVmpyRHN4dkNuVW9uUTVqbGoySTI0d09xZWxPT0dmY0lFalFXRzlYcHZNUVE?oc=5",
          "date": "12-03 09:02"
        },
        {
          "title": "Freight costs are limiting shipments to regions where demand is strong - Farmers' Advance",
          "source": "Farmers' Advance",
          "link": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxPaE1nTWxac0xqV2wxVGZWYlhUYWFlSXBJaHJGeV94MDBPRU1hVml3VXdadVV3MWRYeUxWTzJ2SnNSN1Y1WnFrdTRCeHpxeW5SdWk5NFNoSC1XRmNHVmdONjZRMmN2ODNTS0c3TGpnVnpudVk4Uy1GcGdxVUZybGpWMXVNYlp1UC0xSVlXZlpnT3VXMWNUUGNDb3NKdXlTU3FYOVVCWERPdW9QZTJBRXFBTU9nUDVmNUFtRjRXaDUyVVJDbGZTVFFRaUttamFWcWNyd2c?oc=5",
          "date": "12-01 14:00"
        },
        {
          "title": "Whole milk powder tumbles as GDT prices fall 3.6% - NZ Herald",
          "source": "NZ Herald",
          "link": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxNMkNhcmdMZFM4dnpjRzdMdk1qRXd0RzJmUzN6ajdxNWNSNGlhdkxJRUxhRUtfN3BhenM2TkVTT0NteHFhLWM5dWFPTnp5a2NmbkxVclk2ZDhyMV9EYnhvVkUyakx3dHBrNUxPR3ZOV0VFQ3RGMUZibW15bE1PWm1CRS1sVHRIeDcya3hVQkp0YVFsSWpWcnVXRDdXZ01IUkdNcnY1QjRia2xSSFVCMVg2OWlBM3B5R0lMVXZrNDg3N3d2c0dPS285Yi1PdkxmbHpJVWhyVlBuQ0pQTlk?oc=5",
          "date": "12-02 05:20"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 1.3% 떨어지며 연속 하락세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE41QUItcUJ2T3ltdU5VZHM4UHlBSk1NanhVYlRDemJremI0NzNxaE5rdDJGWW1xdHhVV0VQS2ozSVFTYVhLajh4UWtnelRyZjFNcF9VNmQ5TzdGR192YlpTUmJUdHdhVUZtTVBuWQ?oc=5",
          "date": "06-17 16:00"
        },
        {
          "title": "뉴질랜드 달러 가치 하락: 왜 NZD는 RBNZ 금리 압박에도 약세일까? - EBC Financial Group",
          "source": "EBC Financial Group",
          "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5PWTZ4b0NfZDlwckpnTF9yN3RMajUySkE4R1VidUpKaUZDYkVlWHZtYjlTaTFGLXd6VWpYY1pQOENxbkVBNUMwaUpNTjhQdlFKWEE?oc=5",
          "date": "06-12 16:00"
        }
      ]
    },
    {
      "id": "gdt-smp",
      "nameKr": "GDT 탈지분유 (SMP)",
      "nameEn": "GDT Skim Milk Powder (SMP)",
      "symbol": "GDT-SMP",
      "exchange": "Global Dairy Trade",
      "exchangeUrl": "https://www.globaldairytrade.info/en/product-results/",
      "category": "dairy",
      "categoryKr": "유제품 (GDT Dairy)",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "제과/제빵 및 단백질 식품 원료로 활용되는 글로벌 탈지분유 벤치마크 경매 가격",
      "newsKeywords": "GDT Skim Milk Powder market news",
      "naverQuery": "GDT 탈지분유 가격",
      "guide": {
        "definition": "원유에서 지방을 분리 제거 후 건조한 분말인 탈지분유 - GDT 경매 거래 가격",
        "correlation": "음료, 제과, 빙과류 제조 원가 지표\n버터 부산물로 버터 생산량과 밀접하게 연동",
        "factors": [
          "유럽 및 오세아니아 유가공 공장 가동률",
          "버터박(Buttermilk) 가공 비율 및 유청 단백질 수요",
          "식물성 대체 단백질 시장 가격 동향"
        ]
      },
      "price": 4160.0,
      "change": -27.0,
      "changePercent": -0.64,
      "high52w": 4187.0,
      "low52w": 2431.0,
      "high24h": 4160.0,
      "low24h": 4160.0,
      "high7d": 4187.0,
      "low7d": 4109.0,
      "high1m": 4187.0,
      "low1m": 3689.0,
      "volume": 18200,
      "sparkline": [
        3695.0,
        3689.0,
        3847.0,
        3975.0,
        4109.0,
        4187.0,
        4160.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-11-17 (Event 416)",
            "price": 4187.0
          },
          {
            "time": "2026-12-01 (Event 417)",
            "price": 4160.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-03",
            "price": 4109.0
          },
          {
            "date": "2026-11-17",
            "price": 4187.0
          },
          {
            "date": "2026-12-01",
            "price": 4160.0
          }
        ],
        "1M": [
          {
            "date": "2026-09-15",
            "price": 3689.0
          },
          {
            "date": "2026-10-06",
            "price": 3847.0
          },
          {
            "date": "2026-10-20",
            "price": 3975.0
          },
          {
            "date": "2026-11-03",
            "price": 4109.0
          },
          {
            "date": "2026-11-17",
            "price": 4187.0
          },
          {
            "date": "2026-12-01",
            "price": 4160.0
          }
        ],
        "1Y": [
          {
            "date": "2025-11-18",
            "price": 2542.0
          },
          {
            "date": "2025-12-02",
            "price": 2498.0
          },
          {
            "date": "2025-12-16",
            "price": 2431.0
          },
          {
            "date": "2026-01-06",
            "price": 2564.0
          },
          {
            "date": "2026-01-20",
            "price": 2615.0
          },
          {
            "date": "2026-02-03",
            "price": 2874.0
          },
          {
            "date": "2026-02-17",
            "price": 2973.0
          },
          {
            "date": "2026-03-03",
            "price": 3243.0
          },
          {
            "date": "2026-03-17",
            "price": 3409.0
          },
          {
            "date": "2026-04-07",
            "price": 3381.0
          },
          {
            "date": "2026-04-21",
            "price": 3448.0
          },
          {
            "date": "2026-05-05",
            "price": 3547.0
          },
          {
            "date": "2026-05-19",
            "price": 3552.0
          },
          {
            "date": "2026-06-02",
            "price": 3457.0
          },
          {
            "date": "2026-06-16",
            "price": 3368.0
          },
          {
            "date": "2026-07-07",
            "price": 3135.0
          },
          {
            "date": "2026-07-21",
            "price": 3234.0
          },
          {
            "date": "2026-08-04",
            "price": 3261.0
          },
          {
            "date": "2026-08-18",
            "price": 3502.0
          },
          {
            "date": "2026-09-01",
            "price": 3695.0
          },
          {
            "date": "2026-09-15",
            "price": 3689.0
          },
          {
            "date": "2026-10-06",
            "price": 3847.0
          },
          {
            "date": "2026-10-20",
            "price": 3975.0
          },
          {
            "date": "2026-11-03",
            "price": 4109.0
          },
          {
            "date": "2026-11-17",
            "price": 4187.0
          },
          {
            "date": "2026-12-01",
            "price": 4160.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Whole milk powder tumbles as GDT prices fall 3.6% - NZ Herald",
          "source": "NZ Herald",
          "link": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxNMkNhcmdMZFM4dnpjRzdMdk1qRXd0RzJmUzN6ajdxNWNSNGlhdkxJRUxhRUtfN3BhenM2TkVTT0NteHFhLWM5dWFPTnp5a2NmbkxVclk2ZDhyMV9EYnhvVkUyakx3dHBrNUxPR3ZOV0VFQ3RGMUZibW15bE1PWm1CRS1sVHRIeDcya3hVQkp0YVFsSWpWcnVXRDdXZ01IUkdNcnY1QjRia2xSSFVCMVg2OWlBM3B5R0lMVXZrNDg3N3d2c0dPS285Yi1PdkxmbHpJVWhyVlBuQ0pQTlk?oc=5",
          "date": "12-02 05:20"
        },
        {
          "title": "butter prices GDT | Global Dairy Trade Index Falls 3.6% as Butter and Whole Milk Powder Slide - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZGU4OTBGcS1oTWc5aU9WUW1MbU54bmQ2Ml9ybHowN3k3dXQ4SERxOVFiOW1mMGtlb1M0S3hoZnBLZ0JDS2NIVnFoWWVyTkZ4M1Nab3dhRnpjNktJQ29UZWhtRGVqamprY0dWV1RQaXNjR01NZm0zSG45WG94R3lYaVhZczgzZFA2am54cWJWbDF4T3dVLW5aZ0RQRlZJN1la?oc=5",
          "date": "12-02 07:29"
        },
        {
          "title": "Global dairy prices decline by 3.6% - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMiekFVX3lxTE5sejEwT1ZyOVdjS1I4TFFPMnlweTJxUGRVZXJiczZQd3BLcmFGN2FuMGk0b0dHdXhoODU3MDE1eXBYcW5mbXVrNkwtUnlCb1Z6S184VHMyblF1YnQ3VUtBZEtpUlVlWGRvamZjUzYzUk5pUlBkVDZUSl9B?oc=5",
          "date": "12-02 23:34"
        },
        {
          "title": "GDT records biggest fall in five months - Farmers Weekly",
          "source": "Farmers Weekly",
          "link": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNVGhacjlodnpSWTcyaDdXTFQyM09lZVIyRk85Y094SzQzMUFTVXNRdVJsVnk5T3RpSTczblY2enNMczlDRzdycUV2VTN3blpUTlJTUjVwMWJ5WmI3R0xoRUl5MUhuTXpCWUp5YWlvclFySTk1VFBUaHFkdVJQcDBpVnRneFRVRm9GWXBaYzY0Q0lEbTNrWkNpZk5QVlhCTTM0UHk2Vk5MRE82Uk1VeDBCRkxrb1RZVGpqNE1xemVB?oc=5",
          "date": "12-02 06:00"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 1.3% 떨어지며 연속 하락세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE41QUItcUJ2T3ltdU5VZHM4UHlBSk1NanhVYlRDemJremI0NzNxaE5rdDJGWW1xdHhVV0VQS2ozSVFTYVhLajh4UWtnelRyZjFNcF9VNmQ5TzdGR192YlpTUmJUdHdhVUZtTVBuWQ?oc=5",
          "date": "06-17 16:00"
        }
      ]
    },
    {
      "id": "gdt-butter",
      "nameKr": "GDT 버터 (Butter)",
      "nameEn": "GDT Butter",
      "symbol": "GDT-BUTTER",
      "exchange": "Global Dairy Trade",
      "exchangeUrl": "https://www.globaldairytrade.info/en/product-results/",
      "category": "dairy",
      "categoryKr": "유제품 (GDT Dairy)",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "유지방 가공식품 및 베이커리 핵심 소재인 글로벌 버터 국제 경매 가격",
      "newsKeywords": "Global Dairy Trade Butter price news",
      "naverQuery": "GDT 버터 가격",
      "guide": {
        "definition": "유지방 80% 이상 유제품인 버터 - GDT 경매 거래 가격",
        "correlation": "베이커리·유가공 업체의 직수입 단가 벤치마크\n유지방 수급 불균형 시 단기 변동폭 확대",
        "factors": [
          "베이커리 성수기(연말 및 명절) 수요 집중",
          "계절별 원유 내 유지방(Fat) 함유율 변화",
          "식물성 대체 유지(팜유, 마가린 등)와의 가격차"
        ]
      },
      "price": 3946.0,
      "change": -259.0,
      "changePercent": -6.16,
      "high52w": 6868.0,
      "low52w": 3946.0,
      "high24h": 3946.0,
      "low24h": 3946.0,
      "high7d": 4503.0,
      "low7d": 3946.0,
      "high1m": 4760.0,
      "low1m": 3946.0,
      "volume": 14300,
      "sparkline": [
        5028.0,
        4760.0,
        4740.0,
        4721.0,
        4503.0,
        4205.0,
        3946.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-11-17 (Event 416)",
            "price": 4205.0
          },
          {
            "time": "2026-12-01 (Event 417)",
            "price": 3946.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-03",
            "price": 4503.0
          },
          {
            "date": "2026-11-17",
            "price": 4205.0
          },
          {
            "date": "2026-12-01",
            "price": 3946.0
          }
        ],
        "1M": [
          {
            "date": "2026-09-15",
            "price": 4760.0
          },
          {
            "date": "2026-10-06",
            "price": 4740.0
          },
          {
            "date": "2026-10-20",
            "price": 4721.0
          },
          {
            "date": "2026-11-03",
            "price": 4503.0
          },
          {
            "date": "2026-11-17",
            "price": 4205.0
          },
          {
            "date": "2026-12-01",
            "price": 3946.0
          }
        ],
        "1Y": [
          {
            "date": "2025-11-18",
            "price": 5886.0
          },
          {
            "date": "2025-12-02",
            "price": 5169.0
          },
          {
            "date": "2025-12-16",
            "price": 5012.0
          },
          {
            "date": "2026-01-06",
            "price": 5206.0
          },
          {
            "date": "2026-01-20",
            "price": 5314.0
          },
          {
            "date": "2026-02-03",
            "price": 5773.0
          },
          {
            "date": "2026-02-17",
            "price": 6347.0
          },
          {
            "date": "2026-03-03",
            "price": 6728.0
          },
          {
            "date": "2026-03-17",
            "price": 6868.0
          },
          {
            "date": "2026-04-07",
            "price": 6181.0
          },
          {
            "date": "2026-04-21",
            "price": 5702.0
          },
          {
            "date": "2026-05-05",
            "price": 5525.0
          },
          {
            "date": "2026-05-19",
            "price": 5674.0
          },
          {
            "date": "2026-06-02",
            "price": 5734.0
          },
          {
            "date": "2026-06-16",
            "price": 5516.0
          },
          {
            "date": "2026-07-07",
            "price": 5336.0
          },
          {
            "date": "2026-07-21",
            "price": 5303.0
          },
          {
            "date": "2026-08-04",
            "price": 5225.0
          },
          {
            "date": "2026-08-18",
            "price": 5090.0
          },
          {
            "date": "2026-09-01",
            "price": 5028.0
          },
          {
            "date": "2026-09-15",
            "price": 4760.0
          },
          {
            "date": "2026-10-06",
            "price": 4740.0
          },
          {
            "date": "2026-10-20",
            "price": 4721.0
          },
          {
            "date": "2026-11-03",
            "price": 4503.0
          },
          {
            "date": "2026-11-17",
            "price": 4205.0
          },
          {
            "date": "2026-12-01",
            "price": 3946.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "butter prices GDT | Global Dairy Trade Index Falls 3.6% as Butter and Whole Milk Powder Slide - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZGU4OTBGcS1oTWc5aU9WUW1MbU54bmQ2Ml9ybHowN3k3dXQ4SERxOVFiOW1mMGtlb1M0S3hoZnBLZ0JDS2NIVnFoWWVyTkZ4M1Nab3dhRnpjNktJQ29UZWhtRGVqamprY0dWV1RQaXNjR01NZm0zSG45WG94R3lYaVhZczgzZFA2am54cWJWbDF4T3dVLW5aZ0RQRlZJN1la?oc=5",
          "date": "12-02 07:29"
        },
        {
          "title": "GDT index falls 3.6% as butter and powders decline but cheddar rises - Dairy News Today",
          "source": "Dairy News Today",
          "link": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQUzZrMGZocUpzbVR3TjlKYjBYbU5DY1ZmRW9SMlMyLW43cUxPRzN3Vml5ZkNtUHF5dk9BX29IZDlTTl8zN3hpdlNfcndPY1VsRWhrdGprMUc2VDVNTUZiWTdVRlRFVnhLMnRHVVBqM2ZWZU5mTmNPNDQzVE54UldubFNTVmpyRHN4dkNuVW9uUTVqbGoySTI0d09xZWxPT0dmY0lFalFXRzlYcHZNUVE?oc=5",
          "date": "12-03 09:02"
        },
        {
          "title": "Fat versus protein: changing dynamics - AHDB",
          "source": "AHDB",
          "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1aU1pheEZPR3pmN0NlSWtPNlI5U2lURVFSVlZhRHh4Z1ZxRmFKR1hGckx3a1A5cXdadkdYM1lMblpMUUtGdE9fc0d6bmtmYmxZbjJxNGRVZE9Za2c3aTljOFFzQkgyTklEbk8wR2h3?oc=5",
          "date": "12-03 18:59"
        },
        {
          "title": "Protein Overtakes Fat in Dairy Value as Global Supplies Shift - IndexBox",
          "source": "IndexBox",
          "link": "https://news.google.com/rss/articles/CBMilgFBVV95cUxQWVFnaE4xSDNRclZRUi1CQkJ3MkhXOTB5OGdmcEp2N0ptSEl3aXJoRGhoRXVSNXB6T2ZoSXB0bUJzeXJYV01kdzROMzFyd1BWbExERXVzQnlIckxFb2o4SDVoRTRwQUdjeHlRQ0pqNDVncGlGOGhxZE8yRUc1VVRuUC1tQmxIazRodVdjd0RtMDB6NmJoUnc?oc=5",
          "date": "12-03 20:10"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 1.3% 떨어지며 연속 하락세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE41QUItcUJ2T3ltdU5VZHM4UHlBSk1NanhVYlRDemJremI0NzNxaE5rdDJGWW1xdHhVV0VQS2ozSVFTYVhLajh4UWtnelRyZjFNcF9VNmQ5TzdGR192YlpTUmJUdHdhVUZtTVBuWQ?oc=5",
          "date": "06-17 16:00"
        }
      ]
    },
    {
      "id": "palm",
      "nameKr": "팜유 (Palm Oil)",
      "nameEn": "Crude Palm Oil Futures",
      "symbol": "CPO=F",
      "exchange": "CME / Bursa Malaysia",
      "exchangeUrl": "https://www.bursamalaysia.com/market_information/equities_prices",
      "category": "oil",
      "categoryKr": "식용유 & 유지",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "세계 최대 소비 식용유 원자재로 인도네시아·말레이시아 기후 및 바이오디젤 수요 직결",
      "newsKeywords": "Crude Palm Oil price market news",
      "naverQuery": "팜유 가격 시세",
      "guide": {
        "definition": "인도네시아·말레이시아산 기름야자 열매 추출 식물성 유지, 말레이시아(BMD)/미국 CME 선물 가격",
        "correlation": "가공식품·제과·바이오디젤의 핵심 원가 지표\n실제 수입 시 FOB/CIF 현물 가격과 즉각 연동",
        "factors": [
          "인도네시아 바이오디젤 의무 혼합 비율(B35/B40) 및 수출 규제",
          "동남아 엘니뇨 가뭄에 따른 수확량 감소",
          "대체 식물성 유지인 대두유(Soybean Oil) 가격 추이"
        ]
      },
      "price": 1063.75,
      "change": 25.0,
      "changePercent": 2.41,
      "high52w": 1244.25,
      "low52w": 820.0,
      "high24h": 820.0,
      "low24h": 820.0,
      "high7d": 1067.5,
      "low7d": 1038.75,
      "high1m": 1129.25,
      "low1m": 1038.75,
      "volume": 10,
      "sparkline": [
        1059.25,
        1065.25,
        1065.0,
        1067.5,
        1066.75,
        1038.75,
        1063.75
      ],
      "history": {
        "7D": [
          {
            "date": "11-23",
            "price": 1059.25
          },
          {
            "date": "11-24",
            "price": 1065.25
          },
          {
            "date": "11-25",
            "price": 1065.0
          },
          {
            "date": "11-27",
            "price": 1067.5
          },
          {
            "date": "11-30",
            "price": 1066.75
          },
          {
            "date": "12-01",
            "price": 1038.75
          },
          {
            "date": "12-02",
            "price": 1063.75
          }
        ],
        "1M": [
          {
            "date": "11-03",
            "price": 1129.25
          },
          {
            "date": "11-04",
            "price": 1117.5
          },
          {
            "date": "11-05",
            "price": 1098.25
          },
          {
            "date": "11-06",
            "price": 1075.0
          },
          {
            "date": "11-09",
            "price": 1075.0
          },
          {
            "date": "11-10",
            "price": 1076.5
          },
          {
            "date": "11-11",
            "price": 1100.25
          },
          {
            "date": "11-12",
            "price": 1104.25
          },
          {
            "date": "11-13",
            "price": 1105.0
          },
          {
            "date": "11-16",
            "price": 1101.75
          },
          {
            "date": "11-17",
            "price": 1088.0
          },
          {
            "date": "11-18",
            "price": 1080.75
          },
          {
            "date": "11-19",
            "price": 1075.0
          },
          {
            "date": "11-20",
            "price": 1065.25
          },
          {
            "date": "11-23",
            "price": 1059.25
          },
          {
            "date": "11-24",
            "price": 1065.25
          },
          {
            "date": "11-25",
            "price": 1065.0
          },
          {
            "date": "11-27",
            "price": 1067.5
          },
          {
            "date": "11-30",
            "price": 1066.75
          },
          {
            "date": "12-01",
            "price": 1038.75
          },
          {
            "date": "12-02",
            "price": 1063.75
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1057.37
          },
          {
            "time": "11:00",
            "price": 1059.49
          },
          {
            "time": "13:00",
            "price": 1061.62
          },
          {
            "time": "00:28",
            "price": 1063.75
          }
        ],
        "1Y": [
          {
            "date": "2026-01",
            "price": 1021.0
          },
          {
            "date": "2026-02",
            "price": 1046.75
          },
          {
            "date": "2026-03",
            "price": 1138.0
          },
          {
            "date": "2026-04",
            "price": 1157.0
          },
          {
            "date": "2026-05",
            "price": 1144.5
          },
          {
            "date": "2026-06",
            "price": 1123.0
          },
          {
            "date": "2026-07",
            "price": 1127.5
          },
          {
            "date": "2026-08",
            "price": 1178.0
          },
          {
            "date": "2026-09",
            "price": 1191.0
          },
          {
            "date": "2026-10",
            "price": 1145.25
          },
          {
            "date": "2026-11",
            "price": 1066.75
          },
          {
            "date": "2026-12",
            "price": 1063.75
          }
        ]
      },
      "newsEn": [
        {
          "title": "Palm Oil Price Indonesia, 3 Dec 2026: Export-Driven Test - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMiigFBVV95cUxOdnAxVU9XbDFJRkVid2R4M1pNZ2xmOWlMRl8xYUcyWHRYRXB0YjcxVmg2UmM2cG51ZUNucnlLdmw0OEJWdmRRWnZGc3JOdFFUVkg5UlQtU3RTV0c1YVFCa2xvVDNVWUpGdHlkazlVYkZ0aWgza3VkV2t6UzFhNWhmWElPbTJmcTcwY3c?oc=5",
          "date": "12-03 17:33"
        },
        {
          "title": "Palm Oil Rises as Chinese and Indian Buying Boost Sentiment - Bloomberg.com",
          "source": "Bloomberg.com",
          "link": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNS2ZVUkZBRWJYWVNWXzM0d0pWVmZpSzFfY3ZKWGpOSVZhMXNBcjlZNmJIMjZEN0lqYzFiVjJWbTBuaWhHWjRPajZfeWphTGFOTTUzM1d2dWdJeVl1TnFRRHlpS21WMGZXS0lsYVlEZ1NwUHI3V0Rna1hUY3BWTm5WVDBOT0tkclk2czF1b3plNGNpbjhlaF85YnZtY3ZKSF9mb0ZPZXRtY3V6YnBzUlZN?oc=5",
          "date": "12-02 15:08"
        },
        {
          "title": "Palm oil prices rise over 3% amid stronger crude oil prices and a weaker ringgit - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQSTN0UEI0RFNZa2NWcjBuQWZtSHJUUXJoT1BRZURwLUJFMGthLU5VVVVUSUxCLTVUZURoVkZXcEtaWGFuOVF1MXhBTkpkNHF4OVIxVlZjdUlQeXdsQTNURGhTNm11MVVPbUs5dXljX2xhRThteWlEcDBqYk5MRUtsVlZQVVlxcmI3elZreVRGcTlRd1JRT3oxVVphRDdGbUF2X1FUTXJyZWdrNE1HSGV4SVczY0NOZw?oc=5",
          "date": "12-03 00:09"
        },
        {
          "title": "Malaysian palm oil jumps over 3pc - The Financial Express",
          "source": "The Financial Express",
          "link": "https://news.google.com/rss/articles/CBMinwFBVV95cUxPMlpCWGJNZDhwZGdjV3hqNzlyZFRfaEFzbHNxNGZaLXZkekhlQWJFMGJ4elVVQ1FjNTVYWHptNmE2c29GX1pQbVRjUzM5RzhhMzdMX2RkSW9jMV9kYnRPVVAtalc2cEt2ZUxpNGdCeng2OFp4MHRibERxaEhTY2FocjVNRTFrYklyMmlOejhuN1EtajF2UlpJMHJ0ekViZ0nSAasBQVVfeXFMTW52M2NLdUJUYmtRaWNYU3lJZXlWMkw0MzZlWUhiMWEyYUtUVUtTU0lOOEdvWEZRM1oya1d4VUp4UHc5Y0tqZE1vUE1fWUVqZFNqYjlYZHR3U29RUGVxQWRaZ21WRno2b1NPZUZUeERQYWN4STJnampTUDFlVHlMVFIxTTVlZmFadjhTaXFsWFgwRXN1VGtlY0dqd0VOYl9jOXlyd1BraWkxVGdj?oc=5",
          "date": "12-03 09:13"
        }
      ],
      "newsKr": [
        {
          "title": "인니 “팜유 가격 결정자 되겠다”… 말레이 아성에 도전장 - 아시아투데이",
          "source": "아시아투데이",
          "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBsTGdWYkVpRVlfSDJOelRhQ1pjVUMtVUdYV0YzOEt2TFNlaEZjQ292ZW16b29BcDJzNUVDZlZZODJPRnBicnZNbTV5ck5ITVRSTTdENklQU2VrMFhieXZpY24weW44T1VOZTlkXzdR?oc=5",
          "date": "08-24 16:00"
        },
        {
          "title": "밀가루·팜유에 용기까지 뛰었다…식품업계, 가격 인상 '궁여지책' - 뉴시스",
          "source": "뉴시스",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE8zSnQ4UkszR1psQ0tpLVpfTmIzODYwaWx6UGlkbURQRWZBSDYxbnZwNjhZc2t0OHM0aVEwV1JGY29ZdGJoOHJvOUhTSEd2LWM0b3VHZzRTUExxOWpWSzlHLdIBeEFVX3lxTE9ETGFmQXdoenB4TWdidnpVX1pSQmtEd2EzTzdSU0Vydnp3Uy04eG1iWTRaOWtSVEhEU3BHT1M5czRLT2Jab2QwTDNVM2p0dWpDUnVQV3FLQmZtMGJ4eGZxV1Z2WFJpOFRlYjR2bTFUdjlqYlhkTy1ncw?oc=5",
          "date": "08-19 16:00"
        },
        {
          "title": "세계식량가격지수 3개월 연속 오름세…4월 130.7포인트 - 식품음료신문",
          "source": "식품음료신문",
          "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1fbEljWDY1OFROSXRmNDlPS1RTb1JHWFliLUVNekpWM0J4aHk0TlM2RkprcV9aUUh4QjVkeFVUaVZucWxmZlBsSWZaSlg1SS12VlFzWkpsWnZGc1AtLVVkb0xMZjNxQ2JnYlNFS2NJZw?oc=5",
          "date": "05-15 16:00"
        },
        {
          "title": "해바라기유도 ‘껑충’…유지류 가격 초비상 [푸드360] - 헤럴드경제",
          "source": "헤럴드경제",
          "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE14VjRvazRSVFdoc1RyclRjZWtudlozWm1ESDd4ay14amtHTkllclducHRFYXR5RlVEdVRCbDRZWjJvbExwUlJtbndlVFA0WGZzZk9Ic2V3?oc=5",
          "date": "08-10 16:00"
        }
      ]
    },
    {
      "id": "lauric-oil",
      "nameKr": "라우릭 오일 (Lauric Oil)",
      "nameEn": "Lauric Coconut & Palm Kernel Oil",
      "symbol": "LAURIC",
      "exchange": "Rotterdam / Asian Physical",
      "exchangeUrl": "https://www.indexmundi.com/commodities/?commodity=coconut-oil",
      "category": "oil",
      "categoryKr": "식용유 & 유지",
      "currency": "USD",
      "unit": "USD / MT",
      "unitKr": "톤당 달러",
      "description": "야자유(코코넛유) 및 팜핵유(PKO) 등 라우르산 계열 고급 식물성 유지 원자재",
      "newsKeywords": "Lauric oil Coconut oil market news",
      "naverQuery": "라우릭 오일 야자유 가격",
      "guide": {
        "definition": "팜핵유(CPKO) 및 야자유 등 라우르산 함유 특수 식물성 유지의 로테르담/아시아 현물가",
        "correlation": "선물 시장 부재로 로테르담 공시 현물가가 글로벌 수입 계약 기준\n가공식품 및 화학 유지류 수입 시 단가 산정의 직접 지표",
        "factors": [
          "필리핀·인도네시아 코코넛 수확량 및 태풍 피해",
          "초콜릿 코팅용 대용유지(CBR/CBS) 수요",
          "화장품·계면활성제 등 비식품 화학 산업 수요"
        ]
      },
      "price": 1930.0,
      "change": 6.0,
      "changePercent": 0.31,
      "high52w": 2360.34,
      "low52w": 1450.0,
      "high24h": 1930.0,
      "low24h": 1930.0,
      "high7d": 1941.58,
      "low7d": 1930.0,
      "high1m": 1957.98,
      "low1m": 1930.0,
      "volume": 4050,
      "sparkline": [
        2259.13,
        2360.34,
        2300.0,
        2172.0,
        1979.0,
        1924.0,
        1930.0
      ],
      "history": {
        "7D": [
          {
            "date": "11-27",
            "price": 1930.0
          },
          {
            "date": "11-28",
            "price": 1931.93
          },
          {
            "date": "11-29",
            "price": 1933.86
          },
          {
            "date": "11-30",
            "price": 1935.79
          },
          {
            "date": "12-01",
            "price": 1937.72
          },
          {
            "date": "12-02",
            "price": 1939.65
          },
          {
            "date": "12-03",
            "price": 1941.58
          }
        ],
        "1M": [
          {
            "date": "11-04",
            "price": 1930.0
          },
          {
            "date": "11-05",
            "price": 1930.96
          },
          {
            "date": "11-06",
            "price": 1931.93
          },
          {
            "date": "11-07",
            "price": 1932.9
          },
          {
            "date": "11-08",
            "price": 1933.86
          },
          {
            "date": "11-09",
            "price": 1934.82
          },
          {
            "date": "11-10",
            "price": 1935.79
          },
          {
            "date": "11-11",
            "price": 1936.76
          },
          {
            "date": "11-12",
            "price": 1937.72
          },
          {
            "date": "11-13",
            "price": 1938.68
          },
          {
            "date": "11-14",
            "price": 1939.65
          },
          {
            "date": "11-15",
            "price": 1940.62
          },
          {
            "date": "11-16",
            "price": 1941.58
          },
          {
            "date": "11-17",
            "price": 1942.54
          },
          {
            "date": "11-18",
            "price": 1943.51
          },
          {
            "date": "11-19",
            "price": 1944.48
          },
          {
            "date": "11-20",
            "price": 1945.44
          },
          {
            "date": "11-21",
            "price": 1946.4
          },
          {
            "date": "11-22",
            "price": 1947.37
          },
          {
            "date": "11-23",
            "price": 1948.34
          },
          {
            "date": "11-24",
            "price": 1949.3
          },
          {
            "date": "11-25",
            "price": 1950.26
          },
          {
            "date": "11-26",
            "price": 1951.23
          },
          {
            "date": "11-27",
            "price": 1952.2
          },
          {
            "date": "11-28",
            "price": 1953.16
          },
          {
            "date": "11-29",
            "price": 1954.12
          },
          {
            "date": "11-30",
            "price": 1955.09
          },
          {
            "date": "12-01",
            "price": 1956.06
          },
          {
            "date": "12-02",
            "price": 1957.02
          },
          {
            "date": "12-03",
            "price": 1957.98
          }
        ],
        "1Y": [
          {
            "date": "2025-08",
            "price": 1450.0
          },
          {
            "date": "2025-09",
            "price": 1490.0
          },
          {
            "date": "2025-10",
            "price": 1530.0
          },
          {
            "date": "2025-11",
            "price": 1580.0
          },
          {
            "date": "2025-12",
            "price": 1650.0
          },
          {
            "date": "2026-01",
            "price": 2197.02
          },
          {
            "date": "2026-02",
            "price": 2259.13
          },
          {
            "date": "2026-03",
            "price": 2360.34
          },
          {
            "date": "2026-04",
            "price": 2300.0
          },
          {
            "date": "2026-05",
            "price": 2172.0
          },
          {
            "date": "2026-06",
            "price": 1979.0
          },
          {
            "date": "2026-07",
            "price": 1924.0
          },
          {
            "date": "2026-08",
            "price": 1930.0
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1918.42
          },
          {
            "time": "11:00",
            "price": 1922.28
          },
          {
            "time": "13:00",
            "price": 1926.14
          },
          {
            "time": "00:28",
            "price": 1930.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Palm Oil Market Split as Palm Kernel Oil Rallies and Palm Oil Slips - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOdHoycFloblRNRmZjWmFBTjAzUmhsX0R2WHo2WklDQllNTGtKNmpvN2hTMmtHcVpTOTZwM2VXMllMLVktMjRSYnNqLUFRYWF6eHNidVlZWW5rRG1iOWN5R1Q0VmlXWjN2aDFpNWlCLWRtZzE4ai10MHZpMXRuSnZma21fZHVZQnV1bExweE1EaEZ0Yms?oc=5",
          "date": "08-06 16:00"
        },
        {
          "title": "Desiccated coconuts: weather and energy costs weigh on the markets - Mundus Agri",
          "source": "Mundus Agri",
          "link": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQdWdMdnpYejMtS3BrX1BONGthX0xQYWpVa09DRWVkTVJldXRjSnN2OC10Y2h0aUxOOUVzbVhJbGJ5ZFpZUG50LTZ2YVI4OG1laDlzZTdwZHpqWmxsNHZ5Y1ZGNVlnbEVRSmpPSHNfeWgtV1hyNEd3aDdBSFh2a0MtVm0tUktzZ0czQ2pRWnFYWTcwSUMtRGV2Ym1jdVpOYzA?oc=5",
          "date": "05-13 16:00"
        },
        {
          "title": "Coconut Oil Prices 2026: Latest Chart, Trends & Forecast - IMARC Group",
          "source": "IMARC Group",
          "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE5zUGEyc3ItSUdQTHBOWGMzUkIzYkQwTnU1aDlUTkttbmJRcGhBVDQxODlHdnVHeGhBZXF6QUFMTEtVT1VydllGWkNDMXY2MXgtSEtXSkJmMWs3S3F5d1ZsOTkyMA?oc=5",
          "date": "10-14 16:00"
        },
        {
          "title": "Desiccated coconuts: high supply weighs on prices - Mundus Agri",
          "source": "Mundus Agri",
          "link": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOSzBxNlpldUhhTjdaNFhEQ1BYOWYxeVlVaFRoSE9NXy1xdnYwVXVjdi0zQ3lmZElLeEI2ZWYxWjhrTGhnUEdkY0pMd2pRUkVqV1NKN3BhX2V3VUkxLWdPa09FcjRIZU5sMFRjOUZXa2RvWnN1ejZzVmpOeUxJLWltTDc0UEZtTG8yQVA0MDduZFRES1U?oc=5",
          "date": "06-30 16:00"
        }
      ],
      "newsKr": [
        {
          "title": "DS단석, 국제 바이오에너지 컨퍼런스 'POC 2026' 참가 - 지디넷코리아",
          "source": "지디넷코리아",
          "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9DSEFOcHJRbnNUdVQ5bFBmU0Vuam5YTmdVOG11TTJjVGJFb3lkV21MY19EcTg0dTVHTGQydTI0X3BlcjBWY1pPX1JyMU92b3dsOUJRUkdR?oc=5",
          "date": "02-19 17:00"
        },
        {
          "title": "DS단석, 말레이시아 'POC 2026' 참가…해외 판로 확대 박차 - 전자신문",
          "source": "전자신문",
          "link": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE9TcVlCLW90bkJGSkxHZUstODJvUlQ5emIxNzVWRzl3c2Y2WWUzS3VXeFM5VktQcDhWSTdGZF92Nk42aDhXREs3YlVRZFp0Zw?oc=5",
          "date": "02-19 17:00"
        },
        {
          "title": "DS단석, 말레이시아서 원료 조달·판로 확대 협의 - 디지털투데이",
          "source": "디지털투데이",
          "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5vY2NPRnZrUGQxQkRQR1ZESVZyeTNjb0FIOVpJdFhVM2ZQMVNOZk02NHN0em5nNmZ1ZjVadWhBUnhDQXROTXBNbmhpaTdlZ2ktbDJsZ09SdzRZbjRwUktWWHNERS1VbENSMzdKQ1QzcnZzRVU?oc=5",
          "date": "02-19 17:00"
        }
      ]
    },
    {
      "id": "usd-krw",
      "nameKr": "USD/KRW",
      "nameEn": "US Dollar to Korean Won",
      "symbol": "KRW=X",
      "exchange": "Seoul Foreign Exchange",
      "exchangeUrl": "https://finance.naver.com/marketindex/exchangeDetail.naver?marketindexCd=FX_USDKRW",
      "category": "forex",
      "categoryKr": "환율 (Forex)",
      "currency": "KRW",
      "unit": "KRW / USD",
      "unitKr": "원화/달러",
      "description": "실시간 원/달러 환율 추이 및 일일 매매기준율",
      "newsKeywords": "US Dollar Korean Won USD KRW exchange rate news",
      "naverQuery": "원달러 환율 전망",
      "guide": {
        "definition": "서울 외환시장 기준 미국 달러 대비 대한민국 원화 교환 비율",
        "correlation": "외환 선물/NDF 시장 흐름이 현물 환율에 실시간 반영\n달러 결제 수입 원자재의 원화 환산 매입 원가 최종 결정",
        "factors": [
          "미국 연방준비제도(Fed) 기준금리 정책 방향",
          "국내 수출입 무역수지 및 외국인 자본 유출입",
          "지정학적 리스크에 따른 글로벌 안전자산 선호 심리"
        ]
      },
      "price": 1320.98,
      "change": -6.5,
      "changePercent": -0.49,
      "high52w": 1587.7,
      "low52w": 1317.34,
      "high24h": 1327.4,
      "low24h": 1317.34,
      "high7d": 1343.53,
      "low7d": 1320.98,
      "high1m": 1362.7,
      "low1m": 1320.98,
      "volume": 0,
      "sparkline": [
        1342.65,
        1342.97,
        1343.53,
        1331.47,
        1323.98,
        1327.48,
        1320.98
      ],
      "history": {
        "7D": [
          {
            "date": "11-25",
            "price": 1342.65
          },
          {
            "date": "11-26",
            "price": 1342.97
          },
          {
            "date": "11-27",
            "price": 1343.53
          },
          {
            "date": "11-30",
            "price": 1331.47
          },
          {
            "date": "12-01",
            "price": 1323.98
          },
          {
            "date": "12-02",
            "price": 1327.48
          },
          {
            "date": "12-03",
            "price": 1320.98
          }
        ],
        "1M": [
          {
            "date": "11-03",
            "price": 1344.81
          },
          {
            "date": "11-04",
            "price": 1342.9
          },
          {
            "date": "11-05",
            "price": 1340.07
          },
          {
            "date": "11-06",
            "price": 1356.34
          },
          {
            "date": "11-09",
            "price": 1362.7
          },
          {
            "date": "11-10",
            "price": 1343.84
          },
          {
            "date": "11-11",
            "price": 1341.91
          },
          {
            "date": "11-12",
            "price": 1336.26
          },
          {
            "date": "11-13",
            "price": 1333.78
          },
          {
            "date": "11-16",
            "price": 1333.25
          },
          {
            "date": "11-17",
            "price": 1335.67
          },
          {
            "date": "11-18",
            "price": 1333.01
          },
          {
            "date": "11-19",
            "price": 1330.4
          },
          {
            "date": "11-20",
            "price": 1334.79
          },
          {
            "date": "11-23",
            "price": 1344.31
          },
          {
            "date": "11-24",
            "price": 1341.02
          },
          {
            "date": "11-25",
            "price": 1342.65
          },
          {
            "date": "11-26",
            "price": 1342.97
          },
          {
            "date": "11-27",
            "price": 1343.53
          },
          {
            "date": "11-30",
            "price": 1331.47
          },
          {
            "date": "12-01",
            "price": 1323.98
          },
          {
            "date": "12-02",
            "price": 1327.48
          },
          {
            "date": "12-03",
            "price": 1320.98
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1313.05
          },
          {
            "time": "11:00",
            "price": 1315.7
          },
          {
            "time": "13:00",
            "price": 1318.34
          },
          {
            "time": "00:28",
            "price": 1320.98
          }
        ],
        "1Y": [
          {
            "date": "2026-01",
            "price": 1449.7
          },
          {
            "date": "2026-02",
            "price": 1432.32
          },
          {
            "date": "2026-03",
            "price": 1516.13
          },
          {
            "date": "2026-03",
            "price": 1487.38
          },
          {
            "date": "2026-04",
            "price": 1505.96
          },
          {
            "date": "2026-05",
            "price": 1541.73
          },
          {
            "date": "2026-06",
            "price": 1420.6
          },
          {
            "date": "2026-07",
            "price": 1377.11
          },
          {
            "date": "2026-08",
            "price": 1350.5
          },
          {
            "date": "2026-09",
            "price": 1324.52
          },
          {
            "date": "2026-11",
            "price": 1331.47
          },
          {
            "date": "2026-12",
            "price": 1327.48
          },
          {
            "date": "2026-12",
            "price": 1320.98
          }
        ]
      },
      "newsEn": [
        {
          "title": "Fed Rate Hike Expectations Fuel Dollar Surge: US Dollar Index Breaks 105 to 20-Month High, Japanese Yen Nears Intervention Red Line - BigGo Finance",
          "source": "BigGo Finance",
          "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9LVi00aHBGaHd5WlR6dDFOdlNxVk1NT2RCWU1PNWhBRWxJNmxaUXNTQ2lVOEg2VTJ1M3F6aGxMX0lmZmZsQXlQRVJTOElnd19ISzZMRnl5S3FIQkZCNG9qYXlnTGRkR0h3akNJd1ktemZhakVubnc?oc=5",
          "date": "12-03 16:25"
        },
        {
          "title": "USD/KRW technical analysis: Seller dominance keeps pair below ₩1,324 resistance - Traders Union",
          "source": "Traders Union",
          "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOY0RCV3h0R1VyQk1Vd1praXF3MXAzcTRVU3p6bDEwSXhTSmJFR1lneTd6MHkwMkU1SmxfVEljUlU4bzJuM0JreDV6OUVrWHBzZ01HdTJST3ZibEhvUUgxZmZuRTEzR2puRjZCcWlicmJ4dHdRZm5YWmNVY3JnUlhEV3hmWlg?oc=5",
          "date": "12-03 15:11"
        },
        {
          "title": "Micron Or SK hynix? There's Only One I'd Buy (NASDAQ:MU) - Seeking Alpha",
          "source": "Seeking Alpha",
          "link": "https://news.google.com/rss/articles/CBMiigFBVV95cUxQSk51U3ZfUzhmNGpZajE1dTd1ZVBMY2tYaHZRMV9PMjh2Um5waFpXNWVVLXJ2RDNNdUNlRzllNWlGTmtYQ2g2aXY1QjJkNHhMSzVmTTdHa3kxbm81enBBWjRQUGV1ajhHb3VONk44Y3hockhNVElNWHRESUt4ZEszZzQzeDc0VUlSNUE?oc=5",
          "date": "12-03 22:56"
        },
        {
          "title": "Asia FX: Regional currencies face risks from US Dollar strength - MUFG - www.tmgm.com",
          "source": "www.tmgm.com",
          "link": "https://news.google.com/rss/articles/CBMiygFBVV95cUxNNFN6Qk8zVDJPci1NU1VSd1F0cFVVSmd3bEFBRE9fRGhTZmlkSXJZZjZIdEwyU3UxT2t2ZTdpRXhEbjR0c2pqUmNXZnZhTmhrRmo3WW1kLWllZDB6WHNnSWZENzhJazRmNFItYXZSelc2UFJNVjZMQTQzMnZhZXJpbmZfYi00bTZMelBYQVQtM04zdl9kdlgzX2xKaVZkMENGX0pDckVPQWE3WnVyczZ5QkFPcl94OTk2ZER0blRaaXFOUldCQ2NpekZR?oc=5",
          "date": "12-03 06:33"
        }
      ],
      "newsKr": [
        {
          "title": "[환율 전망] 오늘도 평화로운 서울환시 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1GME9oeldPWWRaeFBXOFFhN0ZDMmx6UmtHZEw3VWhKbUdyUG9udFpqdnd6ZTJBeTF0dXlLOExxU0xBM2Yta1gzb0hNeEVzamJiT2pLYmJCT2RUc1l1RlBFUw?oc=5",
          "date": "12-03 08:01"
        },
        {
          "title": "엔화 달러당 161엔대 '털썩'…원엔 환율은 19년만에 최저치로 - 한국경제",
          "source": "한국경제",
          "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9RazhsY1BYZ2hFRFJRV1RLUnR3V0gtZmlrd01pdE5NQkQ3MUlpdjJqLV9WTVdMN3EzbFNIaS1fdkJzQ241Zy1GQl9jT0t3RGkyakhjdWV6MkxPQQ?oc=5",
          "date": "12-03 08:45"
        },
        {
          "title": "강달러에도 수출 네고 유입이 상쇄⋯\"1320원 후반 등락\" [환율전망] - 이투데이",
          "source": "이투데이",
          "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1QRUpxb2wtMElzaDBIVmExVlVGcG01Z094eGh1cWo4bWJYTFBudlRfSmRjSWx6ZFBTMTlyTEY2UVNrblJBbVdEcW0zUF91dzVqTFhScg?oc=5",
          "date": "12-03 08:22"
        },
        {
          "title": "신한銀 \"내년 달러-원 평균 1,363원…'성장·물가 조합' 주목\" - 연합인포맥스",
          "source": "연합인포맥스",
          "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE52QmItVmRBVUhDNDVUUm5LRzFXV3VINDJyZWdDWVExc2hXcjlfTHlnWWpaTzd5QndSVFh5TTNYMWhPTklrOTJJUVdOMlJ1cV9ZY0tHMWxyekJfUWZlNW5EeHBydHJWdmk2TU9NX2ZMMHY?oc=5",
          "date": "12-01 16:34"
        }
      ]
    },
    {
      "id": "eur-krw",
      "nameKr": "EUR/KRW",
      "nameEn": "Euro to Korean Won",
      "symbol": "EURKRW=X",
      "exchange": "Seoul Foreign Exchange",
      "exchangeUrl": "https://finance.naver.com/marketindex/exchangeDetail.naver?marketindexCd=FX_EURKRW",
      "category": "forex",
      "categoryKr": "환율 (Forex)",
      "currency": "KRW",
      "unit": "KRW / EUR",
      "unitKr": "원화/유로",
      "description": "실시간 원/유로 환율 추이 및 일일 매매기준율",
      "newsKeywords": "Euro Korean Won EUR KRW exchange rate news",
      "naverQuery": "원유로 환율 전망",
      "guide": {
        "definition": "유럽연합 유로화 대비 대한민국 원화 교환 비율",
        "correlation": "글로벌 외환시장(EUR/USD)과 서울 외환시장(USD/KRW) 교차 환율(Cross Rate)로 산출\n유럽산 유제품, 완제품 초콜릿, 가공설비 수입 시 직접 원가 연동",
        "factors": [
          "유럽중앙은행(ECB) 통화 정책 및 금리차",
          "유로존 주요국 경제 성장률 지표",
          "달러화 강세/약세에 따른 EUR/USD 역방향 변동"
        ]
      },
      "price": 1428.6,
      "change": -11.28,
      "changePercent": -0.78,
      "high52w": 1807.42,
      "low52w": 1414.21,
      "high24h": 1437.2,
      "low24h": 1425.2,
      "high7d": 1473.29,
      "low7d": 1414.21,
      "high1m": 1522.67,
      "low1m": 1414.21,
      "volume": 0,
      "sparkline": [
        1471.06,
        1473.14,
        1473.29,
        1414.21,
        1441.52,
        1439.88,
        1428.6
      ],
      "history": {
        "7D": [
          {
            "date": "11-25",
            "price": 1471.06
          },
          {
            "date": "11-26",
            "price": 1473.14
          },
          {
            "date": "11-27",
            "price": 1473.29
          },
          {
            "date": "11-30",
            "price": 1414.21
          },
          {
            "date": "12-01",
            "price": 1441.52
          },
          {
            "date": "12-02",
            "price": 1439.88
          },
          {
            "date": "12-03",
            "price": 1428.6
          }
        ],
        "1M": [
          {
            "date": "11-03",
            "price": 1504.69
          },
          {
            "date": "11-04",
            "price": 1503.96
          },
          {
            "date": "11-05",
            "price": 1505.26
          },
          {
            "date": "11-06",
            "price": 1522.67
          },
          {
            "date": "11-09",
            "price": 1518.11
          },
          {
            "date": "11-10",
            "price": 1504.57
          },
          {
            "date": "11-11",
            "price": 1498.01
          },
          {
            "date": "11-12",
            "price": 1481.23
          },
          {
            "date": "11-13",
            "price": 1474.01
          },
          {
            "date": "11-16",
            "price": 1471.08
          },
          {
            "date": "11-17",
            "price": 1467.45
          },
          {
            "date": "11-18",
            "price": 1464.4
          },
          {
            "date": "11-19",
            "price": 1459.53
          },
          {
            "date": "11-20",
            "price": 1462.41
          },
          {
            "date": "11-23",
            "price": 1472.51
          },
          {
            "date": "11-24",
            "price": 1461.37
          },
          {
            "date": "11-25",
            "price": 1471.06
          },
          {
            "date": "11-26",
            "price": 1473.14
          },
          {
            "date": "11-27",
            "price": 1473.29
          },
          {
            "date": "11-30",
            "price": 1414.21
          },
          {
            "date": "12-01",
            "price": 1441.52
          },
          {
            "date": "12-02",
            "price": 1439.88
          },
          {
            "date": "12-03",
            "price": 1428.6
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1420.03
          },
          {
            "time": "11:00",
            "price": 1422.89
          },
          {
            "time": "13:00",
            "price": 1425.74
          },
          {
            "time": "00:28",
            "price": 1428.6
          }
        ],
        "1Y": [
          {
            "date": "2026-01",
            "price": 1718.01
          },
          {
            "date": "2026-02",
            "price": 1689.54
          },
          {
            "date": "2026-03",
            "price": 1736.26
          },
          {
            "date": "2026-03",
            "price": 1736.6
          },
          {
            "date": "2026-04",
            "price": 1755.9
          },
          {
            "date": "2026-05",
            "price": 1760.27
          },
          {
            "date": "2026-06",
            "price": 1636.68
          },
          {
            "date": "2026-07",
            "price": 1579.97
          },
          {
            "date": "2026-08",
            "price": 1531.43
          },
          {
            "date": "2026-09",
            "price": 1486.26
          },
          {
            "date": "2026-11",
            "price": 1414.21
          },
          {
            "date": "2026-12",
            "price": 1439.88
          },
          {
            "date": "2026-12",
            "price": 1428.6
          }
        ]
      },
      "newsEn": [
        {
          "title": "EUR/USD - CME Group",
          "source": "CME Group",
          "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5TOHhsc003RkJFbkd3V1RWbUhmY1BacUR5anNONTZiR29xbmZ2Umx0RDVWNEdwRWZmY2EyNUloclZXYVZLWWVTTGNNYjRwNFB1NHJ1Zk5kbWExZGs?oc=5",
          "date": "12-01 15:57"
        },
        {
          "title": "Azerbaijan updates official foreign exchange rates for December 3 - Trend News Agency",
          "source": "Trend News Agency",
          "link": "https://news.google.com/rss/articles/CBMiV0FVX3lxTE5kRUM2ZmtENXhZejhfajl3VWhiU3JRV3pKYkNGVy1lWW5PSUFTX2EwbHhnM0xMaWxOS2EzcHFPLWFDYkQ2UWNXR0NtUG5TNkdiNl9tbm42MA?oc=5",
          "date": "12-03 14:19"
        },
        {
          "title": "Nepal Rastra Bank Sets Today's Exchange Rate - Ratopati",
          "source": "Ratopati",
          "link": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOeWJxYWNNUEdpNzFpNUpROEZ4NU5FNl9zYmpMTk9ydHRKWjhfQ2plNldpZDdyS3M4a2dpMG45M3RVaS1VQWd2alE0Q2ZVcEZtdFhxREJZRDhLeGkzU19PamNlWHVJcVRFU3A2eURCTjJ6ZEFiTU56aUJway05bVdNUlY1SVdKSUk2RTJ5Qk0yM0tRZDlHNDJxOWlxb05SUzRqcndr?oc=5",
          "date": "12-03 09:18"
        },
        {
          "title": "CBA currency exchange rates (03.12.2026) - Report.az",
          "source": "Report.az",
          "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE52cmxSX2E3WXVLd2cwUndEMlpYMS1weTZFRzkwVHF1RjVZcWdJOEZBWjZ6Q2ZoVkI1cUpGRXIwOEM0UVRLcUtiUnRxNHl1bUtwZ0tsNndQbUpsWVBCNWYyVktmaFhQRlZ5WkRndjNhbUhPMlNqZXc?oc=5",
          "date": "12-03 14:24"
        }
      ],
      "newsKr": [
        {
          "title": "[환율 전망] 오늘도 평화로운 서울환시 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1GME9oeldPWWRaeFBXOFFhN0ZDMmx6UmtHZEw3VWhKbUdyUG9udFpqdnd6ZTJBeTF0dXlLOExxU0xBM2Yta1gzb0hNeEVzamJiT2pLYmJCT2RUc1l1RlBFUw?oc=5",
          "date": "12-03 08:01"
        },
        {
          "title": "2026년, 2027~2028년 및 향후 EURUSD 예측 및 전망 - LiteFinance",
          "source": "LiteFinance",
          "link": "https://news.google.com/rss/articles/CBMikgFBVV95cUxORi11ZUotZm1OV0JYQ0FDYjJyUGJuUGdNdEtub0FDZm44YVJ4b01CN2UyTTctUl92aUp5b2t0eDlheGFQVWR0SzRKZVFxWWtwQUNWa1VIcUZpVThxLWEyNS1LMGhwaTlqOUI3cWtlRzVIQVoydVc0TGpmaGdSZzBuNkRQd1JQeFhxSHg5cXZUNTQ4Zw?oc=5",
          "date": "12-03 09:22"
        },
        {
          "title": "WTI 가격 전망: 85.00달러 복합 저항선 돌파 후 매수세 우위 - www.tmgm.com",
          "source": "www.tmgm.com",
          "link": "https://news.google.com/rss/articles/CBMi4wFBVV95cUxQUHNGQUloSUZSTFoyOHh1WGVnUDdmTWZrcGZZRjJyNzZWckp2bXk3MmdyWi05LUxMaVllYzZsWlh3cnE0WFlEYmtsanVsbUl0R2FRS0NfdVNCTTNGUU5xaXlTRDdjM1lPaWZpWjNFMktFZ1J3V1lYekdvd3pCODlWcmE5bzlXZnFLS2QtRlNsM3lCTFpJZGhKZHBSVkVrMVptVWV0aVpDTVY5czVobXdNcUV4TU5nLURxSmRyOE9VZU5qNF9sa2kyQ2VQU1d1V2RtSktSajBYSk1oSEl0YnRFeE9Xaw?oc=5",
          "date": "12-03 11:09"
        },
        {
          "title": "엔달러 환율 160엔대 후반으로 상승…日당국 \"필요시 단호 조치\" - 연합뉴스",
          "source": "연합뉴스",
          "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9ETi1HSkFZaHV3WldIWEl2SDBxa21oNkVSRjY3VFdPWEptNVN4eHRFaHBhbkVmcXltSVByWXBPWUY3b2czNk03aUd2Y0p4Q3NQeFJqS011aHFmTDTSAWBBVV95cUxQZTFSZXlGS21Gc2N2WnR6TmZ0cVNVQm5GOUM4Q0dyZzFXell2WDA2S1gwbHJVZjdNQWFCTUpoa1I5LTZLd0pFVDdGZVd5WE1ROXBncWY5V3UzTGx1UXE1eFM?oc=5",
          "date": "12-02 10:37"
        }
      ]
    }
  ]
};

const ITEM_ICONS = {
  'cocoa': '🍫',
  'arabica': '☕',
  'robusta': '🫘',
  'gdt-milk': '🥛',
  'gdt-smp': '🍼',
  'gdt-butter': '🧈',
  'gdt-index': '🐄',
  'palm': '🌴',
  'lauric-oil': '🫙',
  'usd-krw': '💵',
  'eur-krw': '💶'
};

let autoRefreshTimer = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  setupEventListeners();
  renderApp();
  startSilentAutoRefresh();
});

async function loadData() {
  const cacheBuster = `?t=${Date.now()}`;
  const dataUrl = `./data/commodities.json${cacheBuster}`;
  console.log(`[Data Fetch] Attempting to load commodity data from: ${dataUrl}`);

  try {
    const response = await fetch(dataUrl, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });

    console.log(`[Data Fetch] Response received: Status=${response.status} (${response.statusText}), Type=${response.type}, Redirected=${response.redirected}, URL=${response.url}`);

    if (response.ok) {
      const jsonData = await response.json();
      console.log(`[Data Fetch Success] Loaded ${jsonData?.items?.length || 0} commodity items. last_updated: ${jsonData?.last_updated || 'N/A'}`);
      appState.data = jsonData;
    } else {
      const errMsg = `HTTP Error ${response.status} (${response.statusText}) when fetching ${dataUrl}`;
      console.error(`[Data Fetch Error] ${errMsg}`);
      throw new Error(errMsg);
    }
  } catch (err) {
    console.error(`[Data Fetch Exception] Failed to load ${dataUrl}:`, {
      name: err.name,
      message: err.message,
      stack: err.stack
    });
    if (!appState.data) {
      console.warn('[Data Fetch Fallback] Using embedded fallback dataset');
      appState.data = JSON.parse(JSON.stringify(FALLBACK_DATA));
    }
  }
  
  // ALWAYS fetch real-time live forex rates regardless of file:// protocol or network state
  await fetchLiveForex();
}

async function fetchLiveForex() {
  if (!appState.data) return;
  
  let fetched = false;

  // Primary live exchange rate API
  try {
    console.log('[Forex Fetch] Fetching live rates from api.exchangerate-api.com...');
    const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD', { cache: 'no-store' });
    console.log(`[Forex Fetch] Primary API response: Status=${res.status}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.rates && data.rates.KRW) {
        const krw = data.rates.KRW;
        const eur = data.rates.EUR ? (krw / data.rates.EUR) : 1630.4;
        applyForexRates(krw, eur);
        fetched = true;
        console.log(`[Forex Fetch Success] Primary: USD/KRW=${krw}, EUR/KRW=${eur}`);
      }
    }
  } catch (e) {
    console.warn('[Forex Fetch Warning] Primary forex API failed:', e);
  }

  // Backup live exchange rate API
  if (!fetched) {
    try {
      console.log('[Forex Fetch] Fetching backup live rates from open.er-api.com...');
      const res = await fetch('https://open.er-api.com/v6/latest/USD', { cache: 'no-store' });
      console.log(`[Forex Fetch] Backup API response: Status=${res.status}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.rates && data.rates.KRW) {
          const krw = data.rates.KRW;
          const eur = data.rates.EUR ? (krw / data.rates.EUR) : 1630.4;
          applyForexRates(krw, eur);
          fetched = true;
          console.log(`[Forex Fetch Success] Backup: USD/KRW=${krw}, EUR/KRW=${eur}`);
        }
      }
    } catch (e) {
      console.warn('[Forex Fetch Warning] Backup forex API failed:', e);
    }
  }
}

function applyForexRates(usdKrw, eurKrw) {
  if (!appState.data) return;
  
  appState.data.usdKrwRate = parseFloat(usdKrw.toFixed(2));
  appState.data.eurKrwRate = parseFloat(eurKrw.toFixed(2));
  appState.data.lastForexUpdated = new Date().toISOString();
  
  // Sync live rate to items array (USD/KRW and EUR/KRW items in the table)
  if (appState.data.items) {
    const usdItem = appState.data.items.find(i => i.id === 'usd-krw');
    if (usdItem) {
      const prevPrice = usdItem.price;
      usdItem.price = appState.data.usdKrwRate;
      if (prevPrice && prevPrice !== usdItem.price) {
        usdItem.change = parseFloat((usdItem.price - prevPrice).toFixed(2));
        usdItem.changePercent = parseFloat(((usdItem.change / prevPrice) * 100).toFixed(2));
      }
    }
    const eurItem = appState.data.items.find(i => i.id === 'eur-krw');
    if (eurItem) {
      const prevPrice = eurItem.price;
      eurItem.price = appState.data.eurKrwRate;
      if (prevPrice && prevPrice !== eurItem.price) {
        eurItem.change = parseFloat((eurItem.price - prevPrice).toFixed(2));
        eurItem.changePercent = parseFloat(((eurItem.change / prevPrice) * 100).toFixed(2));
      }
    }
  }
}

function startSilentAutoRefresh() {
  if (autoRefreshTimer) clearInterval(autoRefreshTimer);
  // Silently reload data and live forex every 60 seconds in the background
  autoRefreshTimer = setInterval(async () => {
    await loadData();
    renderApp();
  }, 60000);
}

function setupEventListeners() {
  // Time Range Switcher
  document.querySelectorAll('.range-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      appState.selectedRange = e.target.dataset.range;
      renderMainChart();
    });
  });

  // Category Filter Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      appState.activeCategory = e.target.dataset.category;
      renderTable();
    });
  });

  // Card Filter Tabs (주요 품목, 상승, 하락)
  document.querySelectorAll('.card-tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.card-tab-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      appState.cardFilter = e.target.dataset.cardFilter;
      renderHighlightCards();
    });
  });

  // News Modal Close
  const newsModal = document.getElementById('newsModal');
  const closeNewsModalBtn = document.getElementById('closeNewsModal');
  if (closeNewsModalBtn) {
    closeNewsModalBtn.addEventListener('click', () => {
      newsModal.classList.remove('open');
    });
  }
  if (newsModal) {
    newsModal.addEventListener('click', (e) => {
      if (e.target === newsModal) newsModal.classList.remove('open');
    });
  }

  // Search Input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      appState.searchQuery = e.target.value.toLowerCase().trim();
      renderTable();
    });
  }

  // Guide Modal
  const guideModal = document.getElementById('guideModal');
  const closeGuideModal = document.getElementById('closeGuideModal');

  if (closeGuideModal && guideModal) {
    closeGuideModal.addEventListener('click', () => {
      guideModal.classList.remove('open');
    });
  }
  if (guideModal) {
    guideModal.addEventListener('click', (e) => {
      if (e.target === guideModal) guideModal.classList.remove('open');
    });
  }

  // Ticker Controls
  const btnPrev = document.getElementById('btnTickerPrev');
  const btnNext = document.getElementById('btnTickerNext');
  const tickerBanner = document.getElementById('newsTickerBanner');

  if (btnPrev && btnNext) {
    btnPrev.addEventListener('click', () => rotateTicker(-1));
    btnNext.addEventListener('click', () => rotateTicker(1));
  }

  if (tickerBanner) {
    tickerBanner.addEventListener('mouseenter', () => {
      if (appState.tickerTimer) clearInterval(appState.tickerTimer);
    });
    tickerBanner.addEventListener('mouseleave', () => {
      startTickerInterval();
    });
  }

  // Detail Modal Close
  const detailModal = document.getElementById('detailModal');
  document.getElementById('closeDetailModal').addEventListener('click', () => {
    detailModal.classList.remove('open');
  });
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) detailModal.classList.remove('open');
  });

  // Pulse Cow Interaction (일일 시황 리포트 Market Daily & 클립보드 복사)
  const cowBtn = document.getElementById('cowIconBtn');
  const cowBubble = document.getElementById('cowSpeechBubble');
  const cowWrap = document.getElementById('cowTriggerWrap');

  if (cowBtn && cowBubble) {
    cowBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isShowing = cowBubble.classList.contains('show');
      
      // Trigger subtle wiggle animation on SVG icon
      cowBtn.classList.remove('wiggle');
      void cowBtn.offsetWidth; // trigger reflow
      cowBtn.classList.add('wiggle');

      if (isShowing) {
        cowBubble.classList.remove('show');
      } else {
        renderPulseCowPopup();
        cowBubble.classList.add('show');
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (cowWrap && !cowWrap.contains(e.target)) {
        cowBubble.classList.remove('show');
      }
    });

    // Prevent clicks inside popup from bubbling to document
    cowBubble.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }
}

function getWeeklyReportData() {
  if (appState.data && (appState.data.weekly_report || appState.data.daily_briefing)) {
    return appState.data.weekly_report || appState.data.daily_briefing;
  }

  // Fallback calculation from items if weekly_report object isn't present (exclude forex)
  const items = (appState.data && appState.data.items) ? appState.data.items : [];
  const commodityItems = items.filter(i => i.category !== 'forex' && !['usd-krw', 'eur-krw'].includes(i.id));
  const sorted = [...commodityItems].sort((a, b) => (b.changePercent || 0) - (a.changePercent || 0));
  const gainer = sorted[0];
  const loser = sorted[sorted.length - 1];
  
  // Fixed priority order for all 9 commodities: 1) Cocoa/Coffee -> 2) Dairy -> 3) Oils
  const FIXED_ORDER = {
    'cocoa': 1,
    'arabica': 2,
    'robusta': 3,
    'gdt-index': 10,
    'gdt-milk': 11,
    'gdt-smp': 12,
    'gdt-butter': 13,
    'palm': 20,
    'lauric-oil': 21
  };
  // Include ALL commodities in the weekly price list (no exclusion)
  const allCommodities = [...commodityItems].sort((a, b) => (FIXED_ORDER[a.id] || 99) - (FIXED_ORDER[b.id] || 99));

  const formatDaily = (it) => {
    if (!it) return '';
    const cleanName = it.nameKr.split('(')[0].trim();
    const priceStr = it.currency === 'USD' ? `$${it.price.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})}` : `${it.price.toLocaleString('ko-KR')}원`;
    const pctVal = it.changePercent || 0;
    const sign = pctVal > 0 ? '▲' : (pctVal < 0 ? '▼' : '');
    return `${cleanName} : ${priceStr} (${sign}${Math.abs(pctVal).toFixed(2)}%)`;
  };

  const now = new Date();
  const dayNr = (now.getDay() + 6) % 7;
  const curMonday = new Date(now);
  curMonday.setDate(now.getDate() - dayNr);
  const prevMonday = new Date(curMonday);
  prevMonday.setDate(curMonday.getDate() - 7);

  const formatMD = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const formatYMD = (d) => `${d.getFullYear()}-${formatMD(d)}`;

  const findWeekPrice = (it, mondayDate) => {
    const allH = (it.history && it.history['1M']) || (it.history && it.history['7D']) || [];
    for (let offset = 0; offset < 5; offset++) {
      const target = new Date(mondayDate);
      target.setDate(mondayDate.getDate() + offset);
      const md = formatMD(target);
      const ymd = formatYMD(target);
      const entry = allH.find(h => h.date === md || h.date === ymd || (h.date && String(h.date).endsWith(md)));
      if (entry && entry.price) return entry.price;
    }
    return null;
  };

  const formatWeekly = (it) => {
    if (!it) return '';
    const cleanName = it.nameKr.split('(')[0].trim();
    const priceStr = it.currency === 'USD' ? `$${it.price.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})}` : `${it.price.toLocaleString('ko-KR')}원`;
    
    let curP = findWeekPrice(it, curMonday);
    let prevP = findWeekPrice(it, prevMonday);

    if (it.id.startsWith('gdt') || it.category === 'dairy') {
      const allH = ((it.history && it.history['1M']) || (it.history && it.history['7D']) || []).filter(x => x.price);
      if (allH.length >= 2) {
        curP = allH[allH.length - 1].price;
        prevP = allH[allH.length - 2].price;
      }
    }

    if (!curP) curP = it.price;
    if (!prevP) {
      const history7d = it.history && it.history['7D'] ? it.history['7D'] : [];
      const sparkline = it.sparkline || [];
      if (history7d.length >= 2) prevP = history7d[0].price;
      else if (sparkline.length >= 2) prevP = sparkline[0];
      else prevP = it.price;
    }
    
    let wPct = it.changePercent || 0;
    if (prevP && prevP > 0) {
      wPct = ((curP - prevP) / prevP) * 100;
    }
    const sign = wPct > 0 ? '▲' : (wPct < 0 ? '▼' : '');
    return `${cleanName} : ${priceStr} (${sign}${Math.abs(wPct).toFixed(2)}%)`;
  };

  const year = now.getFullYear();
  
  // Calculate ISO week number
  const target = new Date(now.valueOf());
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = target.valueOf();
  target.setMonth(0, 1);
  if (target.getDay() !== 4) {
    target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
  }
  const weekNumber = 1 + Math.ceil((firstThursday - target) / 604800000);

  const curFri = new Date(curMonday);
  curFri.setDate(curMonday.getDate() + 4);
  const fmtD = (d) => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  const weekDateRange = `${fmtD(curMonday)} ~ ${fmtD(curFri)}`;

  const dateStr = `${year}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const reportDateStr = `${dateStr}, ${hours}:${minutes}`;

  const usdItem = items.find(i => i.id === 'usd-krw');
  const eurItem = items.find(i => i.id === 'eur-krw');
  const usdPrice = usdItem ? usdItem.price : (appState.data ? appState.data.usdKrwRate : 1400.48);
  const usdChg = usdItem ? usdItem.change : 0;
  const eurPrice = eurItem ? eurItem.price : (appState.data ? appState.data.eurKrwRate : 1621.4);
  const eurChg = eurItem ? eurItem.change : 0;

  const usdSign = usdChg > 0 ? '▲' : (usdChg < 0 ? '▼' : '');
  const eurSign = eurChg > 0 ? '▲' : (eurChg < 0 ? '▼' : '');

  // Top 1 curated news across all items
  let newsTitle = '글로벌 원자재 공급망 및 주요 품목 시세 동향';
  const newsItem = allCommodities.find(it => it.newsKr && it.newsKr.length > 0) || allCommodities.find(it => it.newsEn && it.newsEn.length > 0);
  if (newsItem) {
    const rawN = (newsItem.newsKr && newsItem.newsKr[0]) || (newsItem.newsEn && newsItem.newsEn[0]);
    if (rawN && rawN.title) {
      const rawTitle = rawN.title;
      const dashIdx = Math.max(rawTitle.lastIndexOf(' - '), rawTitle.lastIndexOf(' – '));
      newsTitle = dashIdx > 10 ? rawTitle.substring(0, dashIdx).trim() : rawTitle.trim();
    }
  }

  return {
    title: `[${year} Week ${weekNumber} Report]`,
    week_number: weekNumber,
    week_date_range: weekDateRange,
    weekly_price_title: `[W${weekNumber} 주요품목가격]`,
    date: dateStr,
    report_date: reportDateStr,
    top_gainer: formatDaily(gainer),
    top_loser: formatDaily(loser),
    weekly_price_list: allCommodities.map(it => formatWeekly(it)),
    fx_usd: `${usdPrice.toLocaleString('ko-KR')}원 (${usdSign}${Math.abs(usdChg).toLocaleString('ko-KR')}원)`,
    fx_eur: `${eurPrice.toLocaleString('ko-KR')}원 (${eurSign}${Math.abs(eurChg).toLocaleString('ko-KR')}원)`,
    news_category: '오늘의 주요 헤드라인',
    news_title: newsTitle
  };
}

function renderPulseCowPopup() {
  const bubble = document.getElementById('cowSpeechBubble');
  if (!bubble) return;

  const b = getWeeklyReportData();
  const now = new Date();
  const weekNum = b.week_number || 34;
  const currentYear = now.getFullYear();
  const reportTitle = b.title || `[${currentYear} Week ${weekNum} Report]`;
  const weeklyPriceTitle = b.weekly_price_title || `[W${weekNum} 주요품목가격]`;
  
  // Calculate week date range (Monday to Friday)
  const dayNr = (now.getDay() + 6) % 7;
  const curMon = new Date(now);
  curMon.setDate(now.getDate() - dayNr);
  const curFri = new Date(curMon);
  curFri.setDate(curMon.getDate() + 4);
  const fmtD = (d) => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  const weekDateRange = b.week_date_range || `${fmtD(curMon)} ~ ${fmtD(curFri)}`;

  const priceLines = b.weekly_price_list || b.other_commodities || [];
  const listArray = Array.isArray(priceLines) ? priceLines : String(priceLines).split('\n').filter(Boolean);
  const weeklyPriceHtml = listArray.map(line => `<div class="pulse-cow-other-line">${line}</div>`).join('');

  const dateStr = b.date || `${currentYear}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const reportDateStr = b.report_date || `${dateStr}, ${hours}:${minutes}`;

  // Weekly report layout strictly contains 3 sections: [일일 원자재 동향], [W{주차} 주요품목가격], [오늘의 주요 헤드라인]
  bubble.innerHTML = `
    <div class="pulse-cow-header">
      <div class="pulse-cow-title">
        <span>${reportTitle}</span>
        <span class="cow-tooltip-wrap">
          <button type="button" class="cow-info-btn" aria-label="리포트 기간 안내" tabindex="0">?</button>
          <span class="cow-tooltip-box">${weekDateRange}</span>
        </span>
      </div>
      <button class="pulse-cow-close" id="closePulseCowBtn" title="닫기" type="button">&times;</button>
    </div>

    <div class="pulse-cow-section">
      <div class="pulse-cow-section-title">
        <span>[일일 원자재 동향]</span>
        <span class="cow-tooltip-wrap">
          <button type="button" class="cow-info-btn" aria-label="일일 원자재 동향 안내" tabindex="0">?</button>
          <span class="cow-tooltip-box">전일 대비 최대 상승 및 하락 품목</span>
        </span>
      </div>
      <div class="pulse-cow-item gainer">
        <span>당일 급등 : ${b.top_gainer}</span>
      </div>
      <div class="pulse-cow-item loser">
        <span>당일 급락 : ${b.top_loser}</span>
      </div>
    </div>

    <div class="pulse-cow-section">
      <div class="pulse-cow-section-title">
        <span>${weeklyPriceTitle}</span>
        <span class="cow-tooltip-wrap">
          <button type="button" class="cow-info-btn" aria-label="주간 주요품목가격 안내" tabindex="0">?</button>
          <span class="cow-tooltip-box">주간 가격 변동률 (해당 주차 월요일 vs 직전 주 월요일 종가)</span>
        </span>
      </div>
      <div class="pulse-cow-other-list">
        ${weeklyPriceHtml}
      </div>
    </div>

    <div class="pulse-cow-section" style="margin-bottom:0;">
      <div class="pulse-cow-section-title">
        <span>[오늘의 주요 헤드라인]</span>
      </div>
      <div class="pulse-cow-news">${b.news_title}</div>
    </div>

    <div style="font-size: 10px; color: #888; margin-top: 10px; text-align: left; padding-left: 2px;">
      Report Date: ${reportDateStr}
    </div>

    <div class="pulse-cow-footer">
      <button class="copy-report-btn" id="copyReportBtn" type="button">Copy</button>
    </div>
  `;

  // Close button inside popup
  const closeBtn = document.getElementById('closePulseCowBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      bubble.classList.remove('show');
    });
  }

  // Copy button
  const copyBtn = document.getElementById('copyReportBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const plainText = `${reportTitle}

[일일 원자재 동향]
당일 급등 : ${b.top_gainer}
당일 급락 : ${b.top_loser}

${weeklyPriceTitle}
${listArray.join('\n')}

[오늘의 주요 헤드라인]
${b.news_title}

Report Date: ${reportDateStr}`;

      copyReportToClipboard(copyBtn, plainText);
    });
  }
}

function copyReportToClipboard(btn, text) {
  const onSuccess = () => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 2000);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(onSuccess)
      .catch(() => fallbackClipboardCopy(text, onSuccess));
  } else {
    fallbackClipboardCopy(text, onSuccess);
  }
}

function fallbackClipboardCopy(text, onSuccess) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    const successful = document.execCommand('copy');
    if (successful && onSuccess) onSuccess();
  } catch (err) {
    console.error('Fallback copy failed', err);
  }
  document.body.removeChild(textarea);
}

function setCurrency(curr) {
  appState.currency = curr;
  renderApp();
}

function getFormattedKstTimestamp() {
  let updatedDate = new Date();
  if (appState.data && appState.data.last_updated) {
    const parsed = new Date(appState.data.last_updated.replace(' ', 'T') + '+09:00');
    if (!isNaN(parsed.getTime())) updatedDate = parsed;
    else updatedDate = new Date(appState.data.lastUpdated || Date.now());
  } else if (appState.data && appState.data.lastUpdated) {
    updatedDate = new Date(appState.data.lastUpdated);
  }
  const year = updatedDate.getFullYear();
  const month = String(updatedDate.getMonth() + 1).padStart(2, '0');
  const day = String(updatedDate.getDate()).padStart(2, '0');
  const hours = String(updatedDate.getHours()).padStart(2, '0');
  const minutes = String(updatedDate.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes} KST`;
}

let toastTimer = null;

function showStatusToast(message, isError = false) {
  let toast = document.getElementById('statusToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'statusToast';
    toast.className = 'status-toast';
    document.body.appendChild(toast);
  }
  
  toast.className = `status-toast ${isError ? 'error' : 'success'} show`;
  toast.innerHTML = `<span>${message}</span>`;

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

let isRefreshing = false;

async function refreshDashboardData(triggerEl) {
  if (isRefreshing) return;
  isRefreshing = true;
  
  console.log('[Pulse Refresh] User triggered manual data refresh');
  if (triggerEl) {
    triggerEl.style.pointerEvents = 'none';
    triggerEl.style.opacity = '0.6';
  }
  
  showStatusToast('최신 원자재 데이터를 갱신하는 중...');
  
  try {
    await loadData();
    renderApp();
    const timeStr = getFormattedKstTimestamp();
    console.log(`[Pulse Refresh Success] Dashboard re-rendered at ${timeStr}`);
    showStatusToast(`최신 데이터로 새로고침되었습니다 (${timeStr})`);
  } catch (err) {
    console.error('[Pulse Refresh Error] Manual refresh failed:', err);
    showStatusToast('데이터 갱신 중 오류가 발생했습니다', true);
  } finally {
    isRefreshing = false;
    if (triggerEl) {
      triggerEl.style.pointerEvents = '';
      triggerEl.style.opacity = '';
    }
  }
}

function renderSystemStatus() {
  const indicator = document.getElementById('systemStatusIndicator');
  if (!indicator) return;

  const timeStr = getFormattedKstTimestamp();
  const isSuccess = !!(appState.data && appState.data.items && appState.data.items.length > 0);

  indicator.className = `system-status-indicator ${isSuccess ? 'success' : 'error'}`;
  indicator.setAttribute('title', `마지막 업데이트: ${timeStr} (클릭하여 새로고침)`);
  indicator.setAttribute('aria-label', `마지막 업데이트: ${timeStr}`);

  indicator.onclick = (e) => {
    e.stopPropagation();
    refreshDashboardData(indicator);
  };
}

function renderApp() {
  renderSystemStatus();
  renderHeaderStatus();
  renderHighlightCards();
  renderMainChart();
  renderTable();
  initNewsTicker();
}

function initNewsTicker() {
  if (!appState.data || !appState.data.items) return;

  // Build combined news pool across all commodities
  const pool = [];
  appState.data.items.forEach(item => {
    const icon = ITEM_ICONS[item.id] || '📦';
    const shortName = item.nameKr.split(' ')[0];

    // Add Korean news first, then English news
    const krList = item.newsKr || item.news || [];
    const enList = item.newsEn || [];

    krList.forEach(art => {
      pool.push({
        icon,
        name: shortName,
        title: art.title,
        source: art.source,
        link: art.link,
        itemId: item.id
      });
    });

    enList.forEach(art => {
      pool.push({
        icon,
        name: shortName,
        title: art.title,
        source: art.source,
        link: art.link,
        itemId: item.id
      });
    });
  });

  if (pool.length === 0) return;

  appState.tickerItems = pool;
  appState.tickerIndex = 0;
  
  displayTickerItem();
  startTickerInterval();
}

function displayTickerItem() {
  if (!appState.tickerItems || appState.tickerItems.length === 0) return;

  const item = appState.tickerItems[appState.tickerIndex];
  const linkEl = document.getElementById('tickerLink');
  if (!linkEl) return;

  // Clean trailing source name suffix from RSS title (e.g. " - 한국경제", " - Reuters")
  let cleanTitle = item.title;
  const lastDashIdx = Math.max(cleanTitle.lastIndexOf(' - '), cleanTitle.lastIndexOf(' – '));
  if (lastDashIdx > 10) {
    cleanTitle = cleanTitle.substring(0, lastDashIdx);
  }

  // Fade out slightly then change content
  linkEl.style.opacity = '0';
  linkEl.style.transform = 'translateY(-4px)';

  setTimeout(() => {
    linkEl.innerHTML = `<span style="color:#60A5FA; font-weight:700;">${item.icon} ${item.name}:</span> ${cleanTitle} <span style="font-size:11.5px; color:#94A3B8; margin-left:6px; font-weight:400;">- ${item.source}</span>`;
    linkEl.href = item.link;
    linkEl.target = '_blank';
    linkEl.onclick = null; // Direct link opening in new tab as requested
    linkEl.style.opacity = '1';
    linkEl.style.transform = 'translateY(0)';
  }, 150);
}

function rotateTicker(direction = 1) {
  if (!appState.tickerItems || appState.tickerItems.length === 0) return;
  appState.tickerIndex = (appState.tickerIndex + direction + appState.tickerItems.length) % appState.tickerItems.length;
  displayTickerItem();
}

function startTickerInterval() {
  if (appState.tickerTimer) clearInterval(appState.tickerTimer);
  appState.tickerTimer = setInterval(() => {
    rotateTicker(1);
  }, 5000); // 5 seconds interval as requested
}

function renderHeaderStatus() {
  if (!appState.data) return;
  const usdRate = appState.data.usdKrwRate ? `₩${appState.data.usdKrwRate.toLocaleString('ko-KR')}` : '-';
  const eurRate = appState.data.eurKrwRate ? `₩${appState.data.eurKrwRate.toLocaleString('ko-KR')}` : '-';
  const textEl = document.getElementById('lastUpdatedText');
  if (textEl) {
    textEl.textContent = `USD/KRW ${usdRate} · EUR/KRW ${eurRate}`;
  }

  const timeStr = getFormattedKstTimestamp();
  const timeEl = document.getElementById('lastUpdatedTime');
  if (timeEl) {
    timeEl.textContent = `클릭 시 즉시 업데이트 | Last Updated: ${timeStr}`;
  }

  const badge = document.getElementById('lastUpdatedBadge');
  if (badge) {
    badge.setAttribute('title', `마지막 업데이트: ${timeStr} (클릭하여 새로고침)`);
    badge.setAttribute('aria-label', `마지막 업데이트: ${timeStr}`);
    badge.onclick = (e) => {
      e.stopPropagation();
      refreshDashboardData(badge);
    };
  }
}

function formatPrice(val, originalCurrency) {
  if (!val) return '-';
  const rate = appState.data ? appState.data.usdKrwRate : 1411.5;

  if (appState.currency === 'KRW') {
    let krwVal = val * rate;
    if (originalCurrency === 'US Cent') {
      krwVal = (val / 100) * rate; // cent -> dollar -> krw
    }
    return '₩' + Math.round(krwVal).toLocaleString('ko-KR');
  }

  // USD mode
  if (originalCurrency === 'US Cent') {
    return val.toFixed(2) + ' ¢';
  }
  return '$' + val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function renderHighlightCards() {
  const container = document.getElementById('highlightCards');
  if (!container || !appState.data || !appState.data.items) return;
  container.innerHTML = '';

  let items = [];
  const filter = appState.cardFilter || 'featured';

  if (filter === 'gainers') {
    // Only items with positive change (> 0), sorted descending, max 4
    items = appState.data.items
      .filter(item => item.changePercent > 0)
      .sort((a, b) => b.changePercent - a.changePercent)
      .slice(0, 4);
  } else if (filter === 'losers') {
    // Only items with negative change (< 0), sorted ascending (biggest drop first), max 4
    items = appState.data.items
      .filter(item => item.changePercent < 0)
      .sort((a, b) => a.changePercent - b.changePercent)
      .slice(0, 4);
  } else {
    // Featured key 4 commodities (코코아, 아라비카, 로부스타, GDT 지수)
    const featuredIds = ['cocoa', 'arabica', 'robusta', 'gdt-index'];
    items = featuredIds.map(id => appState.data.items.find(i => i.id === id)).filter(Boolean);
    if (items.length < 4) {
      items = appState.data.items.slice(0, 4);
    }
  }

  items.forEach(item => {
    const isGain = item.change >= 0;
    const badgeClass = isGain ? 'badge-gain' : 'badge-loss';
    const sign = isGain ? '+' : '';
    const icon = ITEM_ICONS[item.id] || '📦';
    const isActive = item.id === appState.selectedItemId;

    const card = document.createElement('div');
    card.className = `metric-card ${isActive ? 'active-card' : ''}`;
    card.dataset.id = item.id;

    // Remove ( ) and English text within parentheses for clean Korean-only title in highlight cards
    const cleanKrName = item.nameKr.replace(/\s*\([^)]*\)/g, '').trim();
    const shortKrName = cleanKrName.split(' ')[0];

    // Compute 1W (7D) or 1M High & Low (GDT items use 1M as exception)
    const isGdt = item.id.startsWith('gdt') || item.category === 'dairy';
    let rangeLabel = '1W';
    let rangeHigh = item.price;
    let rangeLow = item.price;

    if (isGdt) {
      rangeLabel = '1M';
      const prices1m = (item.history && item.history['1M'] && item.history['1M'].length > 0)
        ? item.history['1M'].map(p => p.price)
        : (item.sparkline || [item.price]);
      rangeHigh = item.high1m || (prices1m.length ? Math.max(...prices1m) : item.price);
      rangeLow = item.low1m || (prices1m.length ? Math.min(...prices1m) : item.price);
    } else {
      rangeLabel = '1W';
      const prices7d = (item.history && item.history['7D'] && item.history['7D'].length > 0)
        ? item.history['7D'].map(p => p.price)
        : (item.sparkline || [item.price]);
      rangeHigh = item.high7d || (prices7d.length ? Math.max(...prices7d) : item.price);
      rangeLow = item.low7d || (prices7d.length ? Math.min(...prices7d) : item.price);
    }

    card.innerHTML = `
      <div class="card-top">
        <div class="card-icon-title">
          <span class="card-icon">${icon}</span>
          <div>
            <div class="card-title-kr">
              <span class="title-desktop">${cleanKrName}</span>
              <span class="title-mobile">${shortKrName}</span>
            </div>
            <div class="card-title-en">${item.symbol}</div>
          </div>
        </div>
        <span class="badge-change ${badgeClass}">
          <span class="badge-full">${sign}${item.changePercent.toFixed(2)}%</span>
          <span class="badge-mobile-trend">${isGain ? '▲ 상승' : '▼ 하락'}</span>
        </span>
      </div>
      <div class="card-value" style="display:flex; align-items:baseline; flex-wrap:wrap; gap:4px;">
        <span>${formatPrice(item.price, item.currency)}</span>
        ${item.original_price_lb ? `<span style="font-size:12px; font-weight:500; color:#94A3B8; letter-spacing:0;">(${item.original_price_lb.toFixed(2)} ¢/lb)</span>` : ''}
      </div>
      <div class="card-subtext">
        <span>${item.unitKr}</span>
        <span class="card-range-1w">${rangeLabel}: <span class="range-val-high">${formatPrice(rangeHigh, item.currency)}</span> / <span class="range-val-low">${formatPrice(rangeLow, item.currency)}</span></span>
      </div>
      <canvas class="card-sparkline" id="spark_${item.id}"></canvas>
    `;

    card.addEventListener('click', () => {
      appState.selectedItemId = item.id;
      updateActiveCardHighlight();
      renderMainChart();
    });

    container.appendChild(card);
    
    // Draw mini sparkline
    setTimeout(() => drawMiniSparkline(`spark_${item.id}`, item.sparkline, isGain), 50);
  });
}

function updateActiveCardHighlight() {
  document.querySelectorAll('.metric-card').forEach(c => {
    if (c.dataset.id === appState.selectedItemId) {
      c.classList.add('active-card');
    } else {
      c.classList.remove('active-card');
    }
  });
}

function drawMiniSparkline(canvasId, dataPoints, isGain) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !dataPoints) return;
  const ctx = canvas.getContext('2d');
  
  // Set width/height
  const w = canvas.clientWidth || 240;
  const h = canvas.clientHeight || 40;
  canvas.width = w;
  canvas.height = h;

  ctx.clearRect(0, 0, w, h);
  
  const min = Math.min(...dataPoints);
  const max = Math.max(...dataPoints);
  const range = (max - min) || 1;

  ctx.beginPath();
  ctx.strokeStyle = isGain ? '#10B981' : '#F43F5E';
  ctx.lineWidth = 2.5;

  dataPoints.forEach((val, idx) => {
    const x = (idx / (dataPoints.length - 1)) * w;
    const y = h - ((val - min) / range) * (h - 8) - 4;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();
}

function renderMainChart() {
  const selectedItem = appState.data.items.find(i => i.id === appState.selectedItemId) || appState.data.items[0];
  const icon = ITEM_ICONS[selectedItem.id] || '📈';

  // Update header text with clickable exchange link
  const exUrl = selectedItem.exchangeUrl || (selectedItem.exchange.includes('Global Dairy Trade') ? 'https://www.globaldairytrade.info/en/product-results/' : 'https://finance.yahoo.com');
  const exLink = `<a href="${exUrl}" target="_blank" style="color:#60A5FA; font-weight:600; text-decoration:underline;">${selectedItem.exchange} ↗</a>`;

  const origCentSub = selectedItem.original_price_lb
    ? `<span style="color:#94A3B8; font-size:12px; font-weight:500; margin-left:6px;">· 벤치마크 원본: (${selectedItem.original_price_lb.toFixed(2)} ¢/lb)</span>`
    : '';

  document.getElementById('chartTitle').textContent = `${icon} ${selectedItem.nameKr}`;
  document.getElementById('chartSubtitle').innerHTML = `${exLink} · ${selectedItem.unitKr} (${selectedItem.symbol}) ${origCentSub}`;

  const historyData = selectedItem.history[appState.selectedRange] || selectedItem.history['7D'];
  const labels = historyData.map(d => d.date || d.time);
  const rawPrices = historyData.map(d => d.price);

  // Convert prices based on currency selection
  const rate = appState.data.usdKrwRate;
  const prices = rawPrices.map(p => {
    if (appState.currency === 'KRW') {
      return selectedItem.currency === 'US Cent' ? Math.round((p / 100) * rate) : Math.round(p * rate);
    }
    return p;
  });

  const ctx = document.getElementById('mainChart').getContext('2d');

  if (appState.chartInstance) {
    appState.chartInstance.destroy();
  }

  const isGain = selectedItem.change >= 0;
  const lineColor = isGain ? '#10B981' : '#3B82F6';
  
  const gradient = ctx.createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, isGain ? 'rgba(16, 185, 129, 0.25)' : 'rgba(59, 130, 246, 0.25)');
  gradient.addColorStop(1, 'rgba(10, 14, 23, 0.0)');

  appState.chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: `${selectedItem.nameKr} (${appState.currency})`,
        data: prices,
        borderColor: lineColor,
        borderWidth: 3,
        pointBackgroundColor: lineColor,
        pointRadius: 4,
        pointHoverRadius: 7,
        fill: true,
        backgroundColor: gradient,
        tension: 0.35
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#111726',
          titleColor: '#F8FAFC',
          bodyColor: '#38BDF8',
          borderColor: 'rgba(255,255,255,0.12)',
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: function(context) {
              const rawVal = rawPrices[context.dataIndex];
              const mainPrice = formatPrice(rawVal, selectedItem.currency);
              if (selectedItem.id === 'arabica') {
                const centVal = (rawVal / 22.0462).toFixed(2);
                return [mainPrice, `(${centVal} ¢/lb)`];
              }
              return mainPrice;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#64748B', font: { family: 'Inter', size: 12 } }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: {
            color: '#64748B',
            font: { family: 'Inter', size: 12 },
            callback: function(val) {
              return appState.currency === 'KRW' ? '₩' + val.toLocaleString() : val;
            }
          }
        }
      }
    }
  });
}

function renderTable() {
  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';

  let filtered = appState.data.items.filter(item => {
    const matchCat = appState.activeCategory === 'all' || item.category === appState.activeCategory;
    const matchQuery = !appState.searchQuery || 
      item.nameKr.toLowerCase().includes(appState.searchQuery) ||
      item.nameEn.toLowerCase().includes(appState.searchQuery) ||
      item.symbol.toLowerCase().includes(appState.searchQuery);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#64748B; padding:32px;">검색 결과가 없습니다.</td></tr>`;
    return;
  }

  filtered.forEach(item => {
    const isGain = item.change >= 0;
    const badgeClass = isGain ? 'badge-gain' : 'badge-loss';
    const sign = isGain ? '+' : '';
    const icon = ITEM_ICONS[item.id] || '📦';

    // 1M High & Low calculation for table
    const prices1m = (item.history && item.history['1M'] && item.history['1M'].length > 0)
      ? item.history['1M'].map(p => p.price)
      : (item.history && item.history['7D'] ? item.history['7D'].map(p => p.price) : [item.price]);
    const high1m = item.high1m || (prices1m.length ? Math.max(...prices1m) : item.price);
    const low1m = item.low1m || (prices1m.length ? Math.min(...prices1m) : item.price);

    // 52 week bar calculation
    const range = item.high52w - item.low52w || 1;
    const pct = Math.max(0, Math.min(100, ((item.price - item.low52w) / range) * 100));

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="cell-item">
          <div class="cell-icon">${icon}</div>
          <div>
            <div class="cell-name-kr">${item.nameKr}</div>
            <div class="cell-symbol">${item.symbol} · ${item.exchange}</div>
          </div>
        </div>
      </td>
      <td>
        <div class="cell-price">${formatPrice(item.price, item.currency)}</div>
        <div class="cell-unit">${item.unitKr} ${item.original_price_lb ? `<span style="color:#94A3B8; font-size:10.5px;">(${item.original_price_lb.toFixed(2)} ¢/lb)</span>` : ''}</div>
      </td>
      <td>
        <span class="badge-change ${badgeClass}">
          ${sign}${item.changePercent.toFixed(2)}%
        </span>
      </td>
      <td>
        <div style="font-size:13px; font-weight:600; color:#E2E8F0;">${formatPrice(high1m, item.currency)}</div>
        <div style="font-size:12px; color:#64748B;">저가 ${formatPrice(low1m, item.currency)}</div>
      </td>
      <td>
        <div class="range-bar-container">
          <div class="range-labels">
            <span>${formatPrice(item.low52w, item.currency)}</span>
            <span>${formatPrice(item.high52w, item.currency)}</span>
          </div>
          <div class="range-track">
            <div class="range-fill" style="width: ${pct}%"></div>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn-primary" style="padding:6px 10px; font-size:12px;" onclick="openDetailModal('${item.id}')">상세분석</button>
          <button class="btn-primary" style="padding:6px 10px; font-size:12px; background:linear-gradient(135deg, #059669 0%, #047857 100%); box-shadow:none;" onclick="openNews('${item.id}')">📰 관련 뉴스</button>
        </div>
      </td>
    `;

    tr.addEventListener('click', (e) => {
      if (e.target.tagName !== 'BUTTON') {
        appState.selectedItemId = item.id;
        updateActiveCardHighlight();
        renderMainChart();
        window.scrollTo({ top: 180, behavior: 'smooth' });
      }
    });

    tbody.appendChild(tr);
  });
}

function openNews(itemId, langPreference) {
  const item = appState.data.items.find(i => i.id === itemId);
  if (!item) return;

  const currentLang = langPreference || appState.newsLang || 'KR';
  appState.newsLang = currentLang;

  const icon = ITEM_ICONS[item.id] || '📦';
  document.getElementById('newsModalTitle').textContent = `📰 ${icon} ${item.nameKr} 관련 실시간 뉴스`;

  const articlesList = (currentLang === 'KR') ? (item.newsKr || item.news || []) : (item.newsEn || item.news || []);

  const articlesHtml = (articlesList && articlesList.length > 0) ? articlesList.map(art => `
    <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); padding:16px; border-radius:12px; margin-bottom:12px; transition:all 0.2s ease;">
      <a href="${art.link}" target="_blank" style="font-size:15px; font-weight:700; color:#3B82F6; text-decoration:none; line-height:1.5; display:block; margin-bottom:8px;">
        ${art.title}
      </a>
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:#94A3B8;">
        <span style="background:${currentLang === 'KR' ? 'rgba(3,207,93,0.15)' : 'rgba(59,130,246,0.15)'}; color:${currentLang === 'KR' ? '#34D399' : '#60A5FA'}; padding:3px 10px; border-radius:4px; font-weight:600;">
          ${art.source}
        </span>
        <span>${art.date || ''}</span>
      </div>
    </div>
  `).join('') : `<p style="color:#94A3B8; font-size:14px; padding:16px;">수집된 최신 뉴스를 불러오는 중입니다...</p>`;

  const cleanTerm = item.nameKr.split(' ')[0];
  const naverSearchTerm = item.naverQuery || (cleanTerm + ' 가격');
  const naverNewsUrl = `https://search.naver.com/search.naver?where=news&query=${encodeURIComponent(naverSearchTerm)}`;
  const targetedUrl = `https://www.google.com/search?q=${encodeURIComponent('"' + cleanTerm + '" futures price (site:reuters.com OR site:bloomberg.com OR site:ft.com OR site:wsj.com)')}&tbm=nws`;
  const bbcTargetUrl = `https://www.google.com/search?q=${encodeURIComponent('"' + cleanTerm + '" price site:bbc.co.uk')}&tbm=nws`;

  document.getElementById('newsModalBody').innerHTML = `
    <!-- Language Toggle Bar -->
    <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.3); padding:10px 16px; border-radius:10px; border:1px solid rgba(255,255,255,0.06); margin-bottom:18px;">
      <span style="font-size:13px; font-weight:600; color:#E2E8F0;">
        선택된 언어: ${currentLang === 'KR' ? '국내 주요 언론 뉴스 (네이버 수집 3개)' : '해외 외신 뉴스 (Reuters/WSJ 수집 3개)'}
      </span>
      <div class="currency-toggle" style="background:rgba(255,255,255,0.06); padding:3px; border-radius:999px;">
        <button class="currency-btn ${currentLang === 'KR' ? 'active' : ''}" onclick="switchNewsLang('${item.id}', 'KR')">KR (국내 뉴스)</button>
        <button class="currency-btn ${currentLang === 'EN' ? 'active' : ''}" onclick="switchNewsLang('${item.id}', 'EN')">EN (외신 뉴스)</button>
      </div>
    </div>

    <!-- Articles Container -->
    <div style="margin-bottom:20px;">
      ${articlesHtml}
    </div>

    <!-- External Search Links -->
    <div style="border-top:1px solid rgba(255,255,255,0.08); padding-top:18px;">
      <h4 style="font-size:14px; font-weight:700; color:#F8FAFC; margin-bottom:12px;">🔍 뉴스 원문 더보기</h4>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="${naverNewsUrl}" target="_blank" class="btn-primary" style="text-decoration:none; padding:9px 16px; font-size:13px; background:#03CF5D; color:#FFF; font-weight:700; box-shadow:0 4px 14px rgba(3,207,93,0.3);">
          네이버 뉴스 검색 ('${naverSearchTerm}')
        </a>
        <a href="${targetedUrl}" target="_blank" class="btn-primary" style="text-decoration:none; padding:9px 16px; font-size:13px; background:linear-gradient(135deg, #059669 0%, #047857 100%);">
          Reuters / Bloomberg 외신 검색
        </a>
        <a href="${bbcTargetUrl}" target="_blank" class="btn-primary" style="text-decoration:none; padding:9px 16px; font-size:13px; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2);">
          BBC News 검색
        </a>
      </div>
    </div>
  `;

  document.getElementById('newsModal').classList.add('open');
}

function switchNewsLang(itemId, lang) {
  openNews(itemId, lang);
}

function stripTrailingDots(text) {
  if (!text) return '';
  return text
    .split('\n')
    .map(line => line.trim().replace(/\.+$/, ''))
    .join('\n');
}

const COMMODITY_GUIDE_DATA = {
  'cocoa': {
    definition: '코트디부아르·가나 등 서아프리카산 카카오두 기준, 미국 ICE 거래소 선물 가격',
    correlation: '글로벌 가공사·제과업체의 원료 매입 단가 기준\n선물 급등 시 6개월~1년 시차를 두고 수입 현물가 및 제품가에 직접 반영',
    factors: [
      '서아프리카 가뭄 및 병충해(CSSVD) 발생 여부',
      '코트디부아르·가나 정부의 수매가(LID) 정책',
      '글로벌 가공업체 분쇄량(Grindings) 지표 및 완제품 소비 수요'
    ]
  },
  'arabica': {
    definition: '브라질·콜롬비아 등 고지대 생산 스페셜티·원두커피용 품종, 미국 ICE 거래소 선물 가격',
    correlation: '국제 원두 거래의 핵심 벤치마크\n수입 현물가는 선물 가격에 산지 프리미엄(Diff) 합산하여 결정',
    factors: [
      '브라질 개화기 가뭄 및 결빙(서리) 피해',
      '브라질 헤알화 환율 변동에 따른 농가 출하량 조절',
      '유럽 삼림벌채방지법(EUDR) 등 글로벌 규제 이슈'
    ]
  },
  'robusta': {
    definition: '베트남·인도네시아 등 저지대 생산 인스턴트·에스프레소용 품종, 런던 ICE Europe 선물 가격',
    correlation: '글로벌 인스턴트 커피 및 캔커피 제조사의 원가 기준\n직관성 확보를 위해 아라비카(¢/lb)와 달리 톤당 달러($/MT)로 환산 표기\n아라비카 가격 급등 시 대체재 수요 증가로 연동성 강화',
    factors: [
      '최대 생산국 베트남 기후(가뭄 및 우기 강우량)',
      '산지 농가의 재고 비축 및 출하 속도',
      '수에즈 운하 등 주요 해상 항로 물류 차질'
    ]
  },
  'gdt-index': {
    definition: '뉴질랜드 폰테라(Fonterra) 중심 글로벌 유제품 경매 플랫폼(GDT) 전 품목 가중평균 지표',
    correlation: '전 세계 유제품 실거래가의 기준 방향성 결정\n2주 단위 경매 체결 결과가 각국 수입 계약 단가에 즉각 반영',
    factors: [
      '중국 내수 원유 재고 수준 및 수입 수요',
      '뉴질랜드·EU 주요 산지의 산유량 증감',
      '국제 유가 변동에 따른 글로벌 해상 운임'
    ]
  },
  'gdt-milk': {
    definition: '원유에서 수분만 제거한 유지방 함유 분말인 전지분유 - GDT 경매 거래 가격',
    correlation: '제과·제빵 및 조제분유 수입 현물 계약의 직접적 기준 가격\n국제 유제품 유통 시장 수급 상황 신속 반영',
    factors: [
      '중국의 전지분유 수입 재개 및 수입량 추이',
      '뉴질랜드 목초지 기후 조건 및 원유 공급량',
      '글로벌 유제품 소비 트렌드'
    ]
  },
  'gdt-wmp': {
    definition: '원유에서 수분만 제거한 유지방 함유 분말인 전지분유 - GDT 경매 거래 가격',
    correlation: '제과·제빵 및 조제분유 수입 현물 계약의 직접적 기준 가격\n국제 유제품 유통 시장 수급 상황 신속 반영',
    factors: [
      '중국의 전지분유 수입 재개 및 수입량 추이',
      '뉴질랜드 목초지 기후 조건 및 원유 공급량',
      '글로벌 유제품 소비 트렌드'
    ]
  },
  'gdt-smp': {
    definition: '원유에서 지방을 분리 제거 후 건조한 분말인 탈지분유 - GDT 경매 거래 가격',
    correlation: '음료, 제과, 빙과류 제조 원가 지표\n버터 부산물로 버터 생산량과 밀접하게 연동',
    factors: [
      '유럽 및 오세아니아 유가공 공장 가동률',
      '버터박(Buttermilk) 가공 비율 및 유청 단백질 수요',
      '식물성 대체 단백질 시장 가격 동향'
    ]
  },
  'gdt-butter': {
    definition: '유지방 80% 이상 유제품인 버터 - GDT 경매 거래 가격',
    correlation: '베이커리·유가공 업체의 직수입 단가 벤치마크\n유지방 수급 불균형 시 단기 변동폭 확대',
    factors: [
      '베이커리 성수기(연말 및 명절) 수요 집중',
      '계절별 원유 내 유지방(Fat) 함유율 변화',
      '식물성 대체 유지(팜유, 마가린 등)와의 가격차'
    ]
  },
  'palm': {
    definition: '인도네시아·말레이시아산 기름야자 열매 추출 식물성 유지, 말레이시아(BMD)/미국 CME 선물 가격',
    correlation: '가공식품·제과·바이오디젤의 핵심 원가 지표\n실제 수입 시 FOB/CIF 현물 가격과 즉각 연동',
    factors: [
      '인도네시아 바이오디젤 의무 혼합 비율(B35/B40) 및 수출 규제',
      '동남아 엘니뇨 가뭄에 따른 수확량 감소',
      '대체 식물성 유지인 대두유(Soybean Oil) 가격 추이'
    ]
  },
  'cpo': {
    definition: '인도네시아·말레이시아산 기름야자 열매 추출 식물성 유지, 말레이시아(BMD)/미국 CME 선물 가격',
    correlation: '가공식품·제과·바이오디젤의 핵심 원가 지표\n실제 수입 시 FOB/CIF 현물 가격과 즉각 연동',
    factors: [
      '인도네시아 바이오디젤 의무 혼합 비율(B35/B40) 및 수출 규제',
      '동남아 엘니뇨 가뭄에 따른 수확량 감소',
      '대체 식물성 유지인 대두유(Soybean Oil) 가격 추이'
    ]
  },
  'lauric-oil': {
    definition: '팜핵유(CPKO) 및 야자유 등 라우르산 함유 특수 식물성 유지의 로테르담/아시아 현물가',
    correlation: '선물 시장 부재로 로테르담 공시 현물가가 글로벌 수입 계약 기준\n가공식품 및 화학 유지류 수입 시 단가 산정의 직접 지표',
    factors: [
      '필리핀·인도네시아 코코넛 수확량 및 태풍 피해',
      '초콜릿 코팅용 대용유지(CBR/CBS) 수요',
      '화장품·계면활성제 등 비식품 화학 산업 수요'
    ]
  },
  'lauric': {
    definition: '팜핵유(CPKO) 및 야자유 등 라우르산 함유 특수 식물성 유지의 로테르담/아시아 현물가',
    correlation: '선물 시장 부재로 로테르담 공시 현물가가 글로벌 수입 계약 기준\n가공식품 및 화학 유지류 수입 시 단가 산정의 직접 지표',
    factors: [
      '필리핀·인도네시아 코코넛 수확량 및 태풍 피해',
      '초콜릿 코팅용 대용유지(CBR/CBS) 수요',
      '화장품·계면활성제 등 비식품 화학 산업 수요'
    ]
  },
  'usd-krw': {
    definition: '서울 외환시장 기준 미국 달러 대비 대한민국 원화 교환 비율',
    correlation: '외환 선물/NDF 시장 흐름이 현물 환율에 실시간 반영\n달러 결제 수입 원자재의 원화 환산 매입 원가 최종 결정',
    factors: [
      '미국 연방준비제도(Fed) 기준금리 정책 방향',
      '국내 수출입 무역수지 및 외국인 자본 유출입',
      '지정학적 리스크에 따른 글로벌 안전자산 선호 심리'
    ]
  },
  'eur-krw': {
    definition: '유럽연합 유로화 대비 대한민국 원화 교환 비율',
    correlation: '글로벌 외환시장(EUR/USD)과 서울 외환시장(USD/KRW) 교차 환율(Cross Rate)로 산출\n유럽산 유제품, 완제품 초콜릿, 가공설비 수입 시 직접 원가 연동',
    factors: [
      '유럽중앙은행(ECB) 통화 정책 및 금리차',
      '유로존 주요국 경제 성장률 지표',
      '달러화 강세/약세에 따른 EUR/USD 역방향 변동'
    ]
  }
};

function openDetailModal(itemId) {
  const item = appState.data.items.find(i => i.id === itemId);
  if (!item) return;

  const icon = ITEM_ICONS[item.id] || '📦';
  // 1. 팝업 타이틀 간소화: '[아이콘] [품목명] 상세'
  document.getElementById('detailTitle').textContent = `${icon} ${item.nameKr} 상세`;
  
  const isGain = item.change >= 0;
  const sign = isGain ? '+' : '';
  const exchangeUrl = item.exchangeUrl || 'https://finance.yahoo.com';
  const exchangeName = item.exchange || '공식 거래소';

  // Compute 7D (or 1M for dairy) history points
  const isGdt = item.id.startsWith('gdt') || item.category === 'dairy';
  const rangeKey = isGdt ? '1M' : '7D';
  const rangeLabel = isGdt ? '최근 1개월' : '최근 7일';
  
  const historyData = (item.history && item.history[rangeKey] && item.history[rangeKey].length > 0)
    ? item.history[rangeKey]
    : ((item.history && item.history['7D'] && item.history['7D'].length > 0)
        ? item.history['7D']
        : (item.sparkline ? item.sparkline.map((p, idx) => ({ date: `D-${idx}`, price: p })) : [{ date: '현재', price: item.price }]));
        
  const prices = historyData.map(h => h.price);
  const rangeHigh = prices.length ? Math.max(...prices) : item.price;
  const rangeLow = prices.length ? Math.min(...prices) : item.price;

  // 2. 품목 기초 가이드 데이터 매핑
  const guide = item.guide || COMMODITY_GUIDE_DATA[item.id] || COMMODITY_GUIDE_DATA[item.id.replace('-wmp', '-milk')] || {
    definition: item.description || '국제 시장 기준 원자재 가격 정보입니다',
    correlation: '국제 선물/현물 벤치마크 가격과 연동되어 거래됩니다',
    factors: ['글로벌 수급 동향 및 기후 요인', '환율 및 운임 변동', '주요 산지 정책 변화']
  };

  const factorListHtml = (guide.factors || []).map(f => `
    <li class="guide-factor-item">
      <span class="guide-factor-dot">▪</span>
      <span>${stripTrailingDots(f)}</span>
    </li>
  `).join('');

  document.getElementById('detailBody').innerHTML = `
    <!-- Top Price Summary Box -->
    <div class="detail-summary-box">
      <div>
        <div style="font-size:12px; color:#94A3B8;">현재 시세</div>
        <div style="font-size:26px; font-family:'Outfit'; font-weight:800; color:#FFF; line-height:1.2;">${formatPrice(item.price, item.currency)}</div>
        <div style="font-size:11.5px; color:#64748B; margin-top:2px;">단위: ${item.unitKr} (${item.unit})</div>
      </div>
      <div style="text-align:right;">
        <span class="badge-change ${isGain ? 'badge-gain' : 'badge-loss'}" style="font-size:14px; padding:4px 12px;">
          ${sign}${item.changePercent.toFixed(2)}%
        </span>
        <div style="font-size:11.5px; color:#94A3B8; margin-top:6px;">거래소: ${item.exchange}</div>
      </div>
    </div>

    <!-- Mini Trend Chart Section (Compact) -->
    <div class="detail-chart-box">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-size:12px; font-weight:700; color:#E2E8F0;">📈 ${rangeLabel} 시세 추이</span>
        <span style="font-size:11px; color:#94A3B8;">
          최고 <span style="color:#10B981; font-weight:600;">${formatPrice(rangeHigh, item.currency)}</span> / 최저 <span style="color:#F43F5E; font-weight:600;">${formatPrice(rangeLow, item.currency)}</span>
        </span>
      </div>
      <div style="height:95px; width:100%; position:relative;">
        <canvas id="detailMiniChart"></canvas>
      </div>
    </div>

    <!-- 3. 신규 '품목 기초 가이드' 영역 -->
    <div class="detail-guide-card">
      <div class="detail-guide-header">
        <span>📚 품목 기초 가이드</span>
      </div>

      <!-- [품목 정의] -->
      <div class="guide-item">
        <div class="guide-label">[품목 정의]</div>
        <p class="guide-text">${stripTrailingDots(guide.definition)}</p>
      </div>

      <!-- [선물-현물 연관성] -->
      <div class="guide-item">
        <div class="guide-label">[선물-현물 연관성]</div>
        <p class="guide-text">${stripTrailingDots(guide.correlation || '').replace(/\n/g, '<br>')}</p>
      </div>

      <!-- [주요 변동 요인] -->
      <div class="guide-item">
        <div class="guide-label">[주요 변동 요인]</div>
        <ul class="guide-factor-list">
          ${factorListHtml}
        </ul>
      </div>
    </div>

    <!-- 4. 출처 버튼: 우측 하단 슬림 링크 버튼 -->
    <div class="detail-modal-footer">
      <a href="${exchangeUrl}" target="_blank" rel="noopener noreferrer" class="btn-source-slim" title="${exchangeName} 공식 데이터 출처 바로가기">
        🔗 ${exchangeName} 공식 출처 ↗
      </a>
    </div>
  `;

  document.getElementById('detailModal').classList.add('open');

  // Render Mini Chart
  setTimeout(() => {
    const canvas = document.getElementById('detailMiniChart');
    if (canvas) {
      if (window.detailMiniChartInstance) {
        window.detailMiniChartInstance.destroy();
      }
      const ctx = canvas.getContext('2d');
      const strokeColor = isGain ? '#10B981' : '#F43F5E';
      const grad = ctx.createLinearGradient(0, 0, 0, 95);
      grad.addColorStop(0, isGain ? 'rgba(16, 185, 129, 0.28)' : 'rgba(244, 63, 94, 0.28)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      window.detailMiniChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: historyData.map(h => h.date || h.time || ''),
          datasets: [{
            data: prices,
            borderColor: strokeColor,
            borderWidth: 2.2,
            backgroundColor: grad,
            fill: true,
            tension: 0.35,
            pointRadius: 2.5,
            pointBackgroundColor: strokeColor,
            pointHoverRadius: 4.5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              borderColor: 'rgba(255, 255, 255, 0.1)',
              borderWidth: 1,
              titleColor: '#E2E8F0',
              bodyColor: '#FFFFFF',
              padding: 6,
              callbacks: {
                label: (c) => ` 시세: ${formatPrice(c.raw, item.currency)}`
              }
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: '#64748B', font: { size: 10 } }
            },
            y: {
              grid: { color: 'rgba(255, 255, 255, 0.04)' },
              ticks: {
                color: '#64748B',
                font: { size: 9.5 },
                callback: (v) => formatPrice(v, item.currency)
              }
            }
          }
        }
      });
    }
  }, 40);
}
