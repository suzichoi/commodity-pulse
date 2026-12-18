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
  "last_updated": "2026-12-18 23:34:45",
  "weekly_report": {
    "title": "[2026 Week 51 Report]",
    "week_number": 51,
    "week_date_range": "2026.12.14 ~ 2026.12.18",
    "weekly_price_title": "[W51 주요품목가격]",
    "date": "2026.12.18",
    "report_date": "2026.12.18, 23:34",
    "top_gainer": "코코아 : $5,622.00 (▲4.15%)",
    "top_loser": "GDT 탈지분유 : $3,981.00 (▼4.30%)",
    "weekly_price_list": [
      "코코아 : $5,622.00 (▼2.95%)",
      "아라비카 커피 : $6,370.25 (▲2.05%)",
      "로부스타 커피 : $2,644.00 (▼5.06%)",
      "GDT 지수 : $3,902.00 (▼6.10%)",
      "GDT 전지분유 : $3,743.00 (▼2.91%)",
      "GDT 탈지분유 : $3,981.00 (▼4.30%)",
      "GDT 버터 : $3,843.00 (▼2.61%)",
      "팜유 : $1,060.75 (▲0.95%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "other_commodities": [
      "코코아 : $5,622.00 (▼2.95%)",
      "아라비카 커피 : $6,370.25 (▲2.05%)",
      "로부스타 커피 : $2,644.00 (▼5.06%)",
      "GDT 지수 : $3,902.00 (▼6.10%)",
      "GDT 전지분유 : $3,743.00 (▼2.91%)",
      "GDT 탈지분유 : $3,981.00 (▼4.30%)",
      "GDT 버터 : $3,843.00 (▼2.61%)",
      "팜유 : $1,060.75 (▲0.95%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "fx_usd": "1,345.03원 (▼8.17원)",
    "fx_eur": "1,436.60원 (▼7.61원)",
    "news_category": "오늘의 주요 헤드라인",
    "news_title": "오늘 12월 18일 농산물: 커피, 코코아 가격, 암울한 날들 이후 상승세 이어가"
  },
  "daily_briefing": {
    "title": "[2026 Week 51 Report]",
    "week_number": 51,
    "week_date_range": "2026.12.14 ~ 2026.12.18",
    "weekly_price_title": "[W51 주요품목가격]",
    "date": "2026.12.18",
    "report_date": "2026.12.18, 23:34",
    "top_gainer": "코코아 : $5,622.00 (▲4.15%)",
    "top_loser": "GDT 탈지분유 : $3,981.00 (▼4.30%)",
    "weekly_price_list": [
      "코코아 : $5,622.00 (▼2.95%)",
      "아라비카 커피 : $6,370.25 (▲2.05%)",
      "로부스타 커피 : $2,644.00 (▼5.06%)",
      "GDT 지수 : $3,902.00 (▼6.10%)",
      "GDT 전지분유 : $3,743.00 (▼2.91%)",
      "GDT 탈지분유 : $3,981.00 (▼4.30%)",
      "GDT 버터 : $3,843.00 (▼2.61%)",
      "팜유 : $1,060.75 (▲0.95%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "other_commodities": [
      "코코아 : $5,622.00 (▼2.95%)",
      "아라비카 커피 : $6,370.25 (▲2.05%)",
      "로부스타 커피 : $2,644.00 (▼5.06%)",
      "GDT 지수 : $3,902.00 (▼6.10%)",
      "GDT 전지분유 : $3,743.00 (▼2.91%)",
      "GDT 탈지분유 : $3,981.00 (▼4.30%)",
      "GDT 버터 : $3,843.00 (▼2.61%)",
      "팜유 : $1,060.75 (▲0.95%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "fx_usd": "1,345.03원 (▼8.17원)",
    "fx_eur": "1,436.60원 (▼7.61원)",
    "news_category": "오늘의 주요 헤드라인",
    "news_title": "오늘 12월 18일 농산물: 커피, 코코아 가격, 암울한 날들 이후 상승세 이어가"
  },
  "lastUpdated": "2026-12-18T23:34:45.786895+09:00",
  "usdKrwRate": 1345.08,
  "eurKrwRate": 1436.6,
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
      "price": 5622.0,
      "change": 224.0,
      "changePercent": 4.15,
      "high52w": 6675.0,
      "low52w": 2798.0,
      "high24h": 5655.0,
      "low24h": 5370.0,
      "high7d": 5622.0,
      "low7d": 5109.0,
      "high1m": 5622.0,
      "low1m": 4847.0,
      "volume": 12407,
      "sparkline": [
        5147.0,
        5109.0,
        5231.0,
        5117.0,
        5195.0,
        5398.0,
        5622.0
      ],
      "history": {
        "1D": [
          {
            "time": "09:00",
            "price": 5588.27
          },
          {
            "time": "11:00",
            "price": 5599.51
          },
          {
            "time": "13:00",
            "price": 5610.76
          },
          {
            "time": "23:34",
            "price": 5622.0
          }
        ],
        "7D": [
          {
            "date": "12-10",
            "price": 5147.0
          },
          {
            "date": "12-11",
            "price": 5109.0
          },
          {
            "date": "12-14",
            "price": 5231.0
          },
          {
            "date": "12-15",
            "price": 5117.0
          },
          {
            "date": "12-16",
            "price": 5195.0
          },
          {
            "date": "12-17",
            "price": 5398.0
          },
          {
            "date": "12-18",
            "price": 5622.0
          }
        ],
        "1M": [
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
            "price": 5246.0
          },
          {
            "date": "12-04",
            "price": 5318.0
          },
          {
            "date": "12-07",
            "price": 5390.0
          },
          {
            "date": "12-08",
            "price": 5387.0
          },
          {
            "date": "12-09",
            "price": 5349.0
          },
          {
            "date": "12-10",
            "price": 5147.0
          },
          {
            "date": "12-11",
            "price": 5109.0
          },
          {
            "date": "12-14",
            "price": 5231.0
          },
          {
            "date": "12-15",
            "price": 5117.0
          },
          {
            "date": "12-16",
            "price": 5195.0
          },
          {
            "date": "12-17",
            "price": 5398.0
          },
          {
            "date": "12-18",
            "price": 5622.0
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
            "price": 5398.0
          },
          {
            "date": "2026-12",
            "price": 5622.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Cocoa Prices Surge on West African Crop Concerns - Barchart.com",
          "source": "Barchart.com",
          "link": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQZHYyVmxyaHJSX18wS3pUOE5QeWNFSkJ6dFpwQjUtS3BRRzBtd29CazcyTWVUS2ZKeW96TW9EUENHb2JSNXpKR0hlN25NVllzZ2pQdmFGVmNkeHlBZ0V5SHM5N2o1OHY0NDh0dXFvOHIxS2U0U1BhdVVydUhpR3hlaTg2RXA1d0pLMkU2X01JRkVEbW1xaE1V?oc=5",
          "date": "12-18 04:25"
        },
        {
          "title": "Axos Financial, Inc. Announces $100 Million Increase to Stock Repurchase Program - Nasdaq",
          "source": "Nasdaq",
          "link": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOcTV0T2FzY25VT1NGVnNfS1ZZSW5waF9DYlZkMmtUZDQzS2RiLW1DeXdaNmZKMUllaDlTdmU3VHFNVnoyS3hLQ1BNUXZlN19PTFZYS2Z3SW5zU1JBd24yMFdOcWQtU0ZjVlIxbVgwVzItY2FDOTBMME9BR3ptcWhqSU9RdGtEMTk2VnV6cjlrSndCQXh4bVNpVmxrQjdSYzRFeGZCUXg5elMwUQ?oc=5",
          "date": "12-18 08:29"
        },
        {
          "title": "Coffee prices could fall further in 2027, while chocolate may become more expensive again - Comunicaffe International",
          "source": "Comunicaffe International",
          "link": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxOUzg5TGo4VkVSSTZBT0R3NmxvZDFraFlBRmlIQnVsVTY1dnZuQVJYcjI4N1Q4dXZGNzhJSVFlSkcyRWRLYnJNZkx4ZUdfNUxieXpYNUdWWFAtYzVkblp0WWpWRUM3X1EtQW1SbldUUFMxYm1pNUhJQ0pDeXFUMDBsUFEwckk5Nlo5RFRENzI0amhicnc1dkV5aFhlT0xld1p2SGlTamp3MGptUzRTNHR5MlhQWVlzVGtV?oc=5",
          "date": "12-17 08:40"
        },
        {
          "title": "Dry Winds, Pricier Chocolate? West African Dryness Lifts Cocoa While Hershey (NYSE: HSY) and Mondelez International (NASDAQ: MDLZ) Take Note - Kalkine",
          "source": "Kalkine",
          "link": "https://news.google.com/rss/articles/CBMiggJBVV95cUxQaTlQbWM4T28tY0FqTjQ1OU9tT1M1RUo3UDFWYmZ5WnNadG16eU1uSmc5STRGTlc4TWw0bW9HS3pTM1VUZ1NIU1pway14S0tGeXZsVHZwWkcxMzlhVG1ONnk2bVVRbGNpRDhKTk9qZGxsODFtVDJ6Rkpha3gxTGhFNi1UUEVqVVNLVDFzeEtUdXBMSFR5Q0k5NHhTZ1A1YzNpRWRzWFlYUmRrYVZuVnlHZS1lY0NBUjNsbV9LSFl4bFZkOWZ6Z1JudGN3UG95cXQ3dms2TW9EWU85R1RDdmh3clViek1JRzJDb29KUXh0b3hURHBlNl8tYUFXX05ha2l3Z0E?oc=5",
          "date": "12-18 17:17"
        }
      ],
      "newsKr": [
        {
          "title": "오늘 12월 18일 농산물: 커피, 코코아 가격, 암울한 날들 이후 상승세 이어가 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPV0NIVmh1ZWlmcVdGMjczY1dvQm1CNlFvdTdBYlZRN1dJSzF5NjhtSE56b1BaMXB0VXpZdGVmYm5RbDREUGhsQmRna2ZCb19FY211VktLTi1LQXdLMllYRFFKcGpmSnFWQ3NjNjROUE5fT1pSSjlHeEZWR3ViSXBWbGhabkJnQWU4TTNKRFJTVk5KNlBsMGZoTDA4QVpVSU5EMkFZTFBwSWs0ZUFfbzI2MDNBN0lGdGtfeldpdkVn?oc=5",
          "date": "12-18 16:27"
        },
        {
          "title": "캐나다 | 초콜릿값 왜 오르나 했더니…코코아 최대 적은 폭염 아닌 폭우 - 밴쿠버 중앙일보",
          "source": "밴쿠버 중앙일보",
          "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxPVkdjUU1ta2dtbmJMakpaZHV1d0tObzRwLXd0bGhNdTc4WXBiRFExSF9OUVF1NUo4aXBZMnZhTlpxWUVzeFRSTXhoOWdaM3ZGeGJGTFdNbWp6bUx6MUpsSGdQbGF4TWtVcjhLbVZIek1lNDZtUlEwOGljcEd2Tzl5UDNMRHo?oc=5",
          "date": "12-16 16:17"
        },
        {
          "title": "오늘 12월 16일 농산물: 커피 가격 인상 조정, 후추 가격 하락 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQZXlZajEzUXl3ZXU4SkRKbXQ3bk83MG91NXc5ZHRHazZJaVl1endfTnFTNnZFd050TVlUNGllT0htVkt6QzQ3bHZUY1FsWnVFM083bl9XdWRoNUJINWIwVC0zNGFhenhkTlhyZHNIa2FJZWRxa096LTRRU2I1SGpiNDBhQl9YVjZ6aTBBNzBvbE1aWENwTjNfVUNaZTlfSnJkdVdSYndGYUJibnQwdXc?oc=5",
          "date": "12-16 14:49"
        },
        {
          "title": "슈퍼 엘니뇨의 청구서···내년 장바구니 물가 더 오른다? - 시사저널e",
          "source": "시사저널e",
          "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE1TdVhWMThUMVZfTHp2aExxRURkaVZiX3RiU3pMNVprdmRnS0VDUWZCLXVValN5a1owcXZMVEZOZGo3bGdoYWxmeGxYa285UnBLSHNPcUt4dUZJTnBjMzZRd0VxT1o3YVVVUDJPRV9qX1otUdIBdkFVX3lxTE1BRFJKN0ZFdXpkcEk1ZTJacS0tX0I2U0o0OXk0ODJ2c0N6LWZmUXR1T2lxc1Q4VUh5LVpBTEw0OU5SNFM4N0JnWWtFYzhVQkJZQ1FJMjZla2hvY0w3QlRjMmxKenpVbmY2ZkNyRDlZdkhkZmwyeUE?oc=5",
          "date": "12-16 16:37"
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
      "price": 6370.25,
      "change": -3.31,
      "changePercent": -0.05,
      "high52w": 8462.43,
      "low52w": 5350.61,
      "high24h": 6373.56,
      "low24h": 6204.9,
      "high7d": 6373.56,
      "low7d": 6111.21,
      "high1m": 6373.56,
      "low1m": 5891.85,
      "volume": 8426,
      "sparkline": [
        6163.02,
        6111.21,
        6144.28,
        6188.37,
        6194.98,
        6373.56,
        6370.25
      ],
      "history": {
        "1D": [
          {
            "time": "09:00",
            "price": 6332.03
          },
          {
            "time": "11:00",
            "price": 6344.77
          },
          {
            "time": "13:00",
            "price": 6357.51
          },
          {
            "time": "23:34",
            "price": 6370.25
          }
        ],
        "7D": [
          {
            "date": "12-10",
            "price": 6163.02
          },
          {
            "date": "12-11",
            "price": 6111.21
          },
          {
            "date": "12-14",
            "price": 6144.28
          },
          {
            "date": "12-15",
            "price": 6188.37
          },
          {
            "date": "12-16",
            "price": 6194.98
          },
          {
            "date": "12-17",
            "price": 6373.56
          },
          {
            "date": "12-18",
            "price": 6370.25
          }
        ],
        "1M": [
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
            "price": 6070.42
          },
          {
            "date": "12-04",
            "price": 5995.46
          },
          {
            "date": "12-07",
            "price": 6020.82
          },
          {
            "date": "12-08",
            "price": 6032.94
          },
          {
            "date": "12-09",
            "price": 6145.38
          },
          {
            "date": "12-10",
            "price": 6163.02
          },
          {
            "date": "12-11",
            "price": 6111.21
          },
          {
            "date": "12-14",
            "price": 6144.28
          },
          {
            "date": "12-15",
            "price": 6188.37
          },
          {
            "date": "12-16",
            "price": 6194.98
          },
          {
            "date": "12-17",
            "price": 6373.56
          },
          {
            "date": "12-18",
            "price": 6370.25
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
            "price": 6373.56
          },
          {
            "date": "2026-12",
            "price": 6370.25
          }
        ]
      },
      "newsEn": [
        {
          "title": "Arabica Coffee Falls as Supply Concerns Ease - Nasdaq",
          "source": "Nasdaq",
          "link": "https://news.google.com/rss/articles/CBMifkFVX3lxTE5NZkV4RFhuMVpmbmJVUkRFakd2SVlNM05OTlJNVHpSQ3kwdHRhZnVJM2hmTzlGc1hodGlwNnlTWXp1ejlJNWZVaGtJN0o2V09ZVms2dXdLTEZIOWpqTEdYeWVnMVB5eFlHemt4MEhKd3dTR1hITkd4dm5hQmowZw?oc=5",
          "date": "12-17 04:58"
        },
        {
          "title": "Arabica Coffee Prices Pressured as Supply Concerns Ease - Yahoo Finance",
          "source": "Yahoo Finance",
          "link": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNMDZYT2NnOVA2RjBQQ1dHalNmQlNGOVhrejRaQWFSTGxseGloTllqZ2d4UlVKZFJZbzBPa29Tbk82UGZ3YS1GM1hXLVltdENDblc0UTlDQ21Yb003WlV0QW81OGk3bEJTSkw5V1c3eWtBNXgtQUxYVlFwdmd6ZV9kdVZiSEVlQkF0V3ZuTS1xa1VTU0hydlpIVDdaM0stVHdQQ01kVGRueS1wMy02?oc=5",
          "date": "12-17 04:21"
        },
        {
          "title": "Global Coffee Market Outlook: Record Production, Persistent Risks - Daily Coffee News by Roast Magazine",
          "source": "Daily Coffee News by Roast Magazine",
          "link": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOTXBGcmE4OXgzcjc3Nm51N0lxdjB1b24wUlJ3Rk0ySlJ3N2h3MEdCU0UtYjNjZmtPSWtvRTcwR0FPaWdmTC03RXJxVC0wekViTFJ2Qkw5YWJzbEJKZXNjdUo3SlRyOWtlSkNvR3NOTTBaZ01zOHRqb01BSHJFUjh1N0hZTWNobXQySDNCNzJtNG9BaDdJQUFad0U4X1owVjZEaWE0RWt3?oc=5",
          "date": "12-18 01:57"
        },
        {
          "title": "SOFTS-Arabica coffee prices fall on rising exchange stocks - marketscreener.com",
          "source": "marketscreener.com",
          "link": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNakEzbTkwTXJmTEJyamhRdEc3akZHM0c0Y3FVVWI1eURKUVhkcUk1cDBQOWxkMEVvMDVuN0ZtNGVLLU84c2VuVmpRZU9BVkhwc04wbGFyZno3QnNyQnlkd1VKUkNwckYzdHBpQVdPcWlKTXhhV3hqaFA5eHQ5TnZFQ0xXbzI2bjQ1VU1tbGtwMW4xc3JSTDJvdVNTWWZVOXBKMy1pRm5GQS1wczhETFdWYw?oc=5",
          "date": "12-16 21:30"
        }
      ],
      "newsKr": [
        {
          "title": "2026년 12월 18일 오늘 커피 가격: 3거래일 연속 상승하여 7거래일 만에 최고치를 기록했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNbmlDRjczUjJKUGswM3lQazBOM1JLWTItUk5IQ1RibVhlTnJNLVpTSG1DdlZwY0s3S3BrQ0N1UmVtdFNDa2dKeUxtUXByT25LUWVVVHRjT1lvbmpSenR0UmdHNmtXTTRfV1pqR0FkU0pEcVVZNU96V1NvRG1jWEhpem9ncXRnTldSSlI5RkI5bmRaRUhadHFGMjJHS3dkTU1CMmU2TkZ3?oc=5",
          "date": "12-18 14:25"
        },
        {
          "title": "2026년 12월 18일 오늘 커피 가격: kg당 600~800 VND 소폭 상승. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMihwFBVV95cUxQVVpqdkpoLVMtQVpYak5HNkR5U0hwd2ZpSlJpZVlGaEJHQ3pNRWY2cUc2LWVwVmFkYUFobEtrNkt4d1EteW53cXRVT1hlRWx6RTdweFQzekZoZ0Flb192NDlfNW1Tdmg5OGVuem1mWnM2QVhJZkhCcjJCZUJCWjJVVzlvM3lyWDg?oc=5",
          "date": "12-18 21:45"
        },
        {
          "title": "커피 가격 급등, 베트남 기록적인 생산량 목표 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMiowFBVV95cUxQcmJ2MHl5YmUwLVE0NDJ2MkFfMk5vcFdyTklIOEZZOUxaM3NvemNDTUlCa1lNbE5zNlpfWVg5Snl6enZxTHpEelJ1bWRfajllYnk4clVabnAtQ1Jsbm9wMnh3NEdIbDQycVRJak1INm1wbUdaYVM4Z1YzT2F2U29QalRUVExfX2Q4QnRSdnd1eldjZkNyU0FyQmdUQ0txMnFaZzFB?oc=5",
          "date": "12-18 16:22"
        },
        {
          "title": "2026년 12월 18일 오늘 커피 가격: 모든 품목 가격이 kg당 최대 1,000 VND까지 일괄 인상되었습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQaFl0RWZRMGhRWHI2MmIzdXJfUXBqd2hma1REUEdOSmZIN2xpa2hZc2pPYkdoUnFHdmpDTnpnM01xMEtWeUlVVWdlRWhTby1kX0doQWw0S194anJSVHhnUnQtaFZlM29Hd0FmNTN5NlQ2cjJjNXFocjU2cnN6cXpyLXlaV1VJUkI5VF9BaVIyZGxCUQ?oc=5",
          "date": "12-18 08:44"
        }
      ],
      "original_price_lb": 288.95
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
      "price": 2644.0,
      "change": -100.0,
      "changePercent": -3.64,
      "high52w": 3305.0,
      "low52w": 2115.2,
      "high24h": 2670.44,
      "low24h": 2617.56,
      "high7d": 2920.0,
      "low7d": 2636.0,
      "high1m": 3196.0,
      "low1m": 2636.0,
      "volume": 12850,
      "sparkline": [
        2920.0,
        2903.0,
        2785.0,
        2717.0,
        2780.0,
        2752.0,
        2636.0
      ],
      "history": {
        "7D": [
          {
            "date": "12-03",
            "price": 2920.0
          },
          {
            "date": "12-04",
            "price": 2903.0
          },
          {
            "date": "12-07",
            "price": 2785.0
          },
          {
            "date": "12-08",
            "price": 2717.0
          },
          {
            "date": "12-09",
            "price": 2780.0
          },
          {
            "date": "12-10",
            "price": 2752.0
          },
          {
            "date": "12-11",
            "price": 2636.0
          }
        ],
        "1M": [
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
            "price": 2954.0
          },
          {
            "date": "11-25",
            "price": 2798.0
          },
          {
            "date": "11-26",
            "price": 2857.0
          },
          {
            "date": "11-27",
            "price": 2946.0
          },
          {
            "date": "11-30",
            "price": 2982.0
          },
          {
            "date": "12-01",
            "price": 2927.0
          },
          {
            "date": "12-02",
            "price": 2952.0
          },
          {
            "date": "12-03",
            "price": 2920.0
          },
          {
            "date": "12-04",
            "price": 2903.0
          },
          {
            "date": "12-07",
            "price": 2785.0
          },
          {
            "date": "12-08",
            "price": 2717.0
          },
          {
            "date": "12-09",
            "price": 2780.0
          },
          {
            "date": "12-10",
            "price": 2752.0
          },
          {
            "date": "12-11",
            "price": 2636.0
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 2628.14
          },
          {
            "time": "11:00",
            "price": 2633.42
          },
          {
            "time": "13:00",
            "price": 2638.71
          },
          {
            "time": "23:34",
            "price": 2644.0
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
          "title": "Coffee Prices Climb with the Brazilian Real - Barchart.com",
          "source": "Barchart.com",
          "link": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNbHR1VkhtQ2ttbmpibjNPQzIwTE5xT0d6NS01WG9ESi1pTEJEZ0FVZGZCN3RnUS16ZmJIQ0pWQkVrWkJfNjYxVXgxbGdtTGpfOFRYREJRZmRfU0xrQTRyT0xzbHAtX21sVG9iRHBwTU9YeTlVdjB1UmUxczIwZFpuQXhwd2NoR1FqN1c4ZVctaEI?oc=5",
          "date": "12-18 04:24"
        },
        {
          "title": "Arabica Coffee Prices Pressured as Supply Concerns Ease - TradingView",
          "source": "TradingView",
          "link": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPVGt2cTFMTjBOd3RoTHJtTDhpODhORGlOTk9iVmdleVk1WUItLVM4RlBNX3JjT3RPcnp5ZmNCZWE4QW1FMkx0Q1NlVWgxU3hwb184Z3M4cEJnRHVpYWpWaHA2RDFqbkNneTl6dEN1VUxGNlhtOFY4anljOHp3b1FmSVZCVFBSdjRFMWlfRS1hWU5tNWdqLXc3SG1LSmxnX2Mwb25PVWhDMVZJOG11LVdCcW9uT0k?oc=5",
          "date": "12-17 04:21"
        },
        {
          "title": "Robusta Coffee Brews Up a Three-Year Low as Vietnam's Harvest Floods In, With J.M. Smucker (NYSE: SJM) and Keurig Dr Pepper (NASDAQ: KDP) Exposed - Kalkine",
          "source": "Kalkine",
          "link": "https://news.google.com/rss/articles/CBMihgJBVV95cUxOb0Y5ZGZFaDd3Y0FLYjBNV2pIaGM2QlJNWFptWkdpMi1ySm5wMXhCVnA4QWVLM1BnYVUtY1U0TkRNT0VhZEpHTGxQNU5YM0w5UUh4ZzhNa0d0U3dIOHJGaW5YYWR4LUNFOWRvdjVRbWpEc3kzcWdkcTA5N3lPT1hfVEtheGk4anUwcmM2aHRkZFBwak82bEhkREVBRzZ0OUIzalEyTTFDMHJRWTRJMEU4U08welgwTTBoY3hCVmExSVk0Yk56UHBEblNqWm5EY1pUVmdoTnUtdXdnUXZOS293WF9ZTWpBOHJpc2pvOXRJWlRsX2RoNGh0bmI3WlFQLXlmcUhlNlhR?oc=5",
          "date": "12-18 17:17"
        },
        {
          "title": "Robusta Coffee Bounced Off A Three-Year Low - Finimize",
          "source": "Finimize",
          "link": "https://news.google.com/rss/articles/CBMifEFVX3lxTE9uZUFhaWZUX2ViR2ViZ01EYXBueThDbjJSNjZUeGx4cm9uS1FkUERoZzlSWlZNWk9xUXh1VEhmNVBTVVJYS0YySHdjNkFHV3FPYm9YNVpTNnF2VktkZUtlbjJPTkttN01nVmRib1NrQ2VEOXhtX1BYYmhSMTI?oc=5",
          "date": "12-16 06:39"
        }
      ],
      "newsKr": [
        {
          "title": "2026년 12월 18일 오늘 커피 가격: 3거래일 연속 상승하여 7거래일 만에 최고치를 기록했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNbmlDRjczUjJKUGswM3lQazBOM1JLWTItUk5IQ1RibVhlTnJNLVpTSG1DdlZwY0s3S3BrQ0N1UmVtdFNDa2dKeUxtUXByT25LUWVVVHRjT1lvbmpSenR0UmdHNmtXTTRfV1pqR0FkU0pEcVVZNU96V1NvRG1jWEhpem9ncXRnTldSSlI5RkI5bmRaRUhadHFGMjJHS3dkTU1CMmU2TkZ3?oc=5",
          "date": "12-18 14:25"
        },
        {
          "title": "2026년 12월 18일 오늘 커피 가격: kg당 600~800 VND 소폭 상승. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMihwFBVV95cUxQVVpqdkpoLVMtQVpYak5HNkR5U0hwd2ZpSlJpZVlGaEJHQ3pNRWY2cUc2LWVwVmFkYUFobEtrNkt4d1EteW53cXRVT1hlRWx6RTdweFQzekZoZ0Flb192NDlfNW1Tdmg5OGVuem1mWnM2QVhJZkhCcjJCZUJCWjJVVzlvM3lyWDg?oc=5",
          "date": "12-18 21:45"
        },
        {
          "title": "커피 가격 급등, 베트남 기록적인 생산량 목표 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMiowFBVV95cUxQcmJ2MHl5YmUwLVE0NDJ2MkFfMk5vcFdyTklIOEZZOUxaM3NvemNDTUlCa1lNbE5zNlpfWVg5Snl6enZxTHpEelJ1bWRfajllYnk4clVabnAtQ1Jsbm9wMnh3NEdIbDQycVRJak1INm1wbUdaYVM4Z1YzT2F2U29QalRUVExfX2Q4QnRSdnd1eldjZkNyU0FyQmdUQ0txMnFaZzFB?oc=5",
          "date": "12-18 16:22"
        },
        {
          "title": "오늘의 농업 뉴스(12월 18일): 커피 가격은 상승했고, 쌀 가격은 소폭 하락했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNVmNKUlF5dUtHX3hqSmRjLXJ6cTlnTHEyTTNhQTMyTVZmZ3owdldiN1BLczNVdVpKSVU1VUs4M0N4R3lSUVE3WnQ0TjdpdjZWNzVzcnpmVUZkYUtSaEk4dXVvNkpDWkZMdXJFSVpDcncyWDU4SmdwbUdJOXVDTUdzcEZfTDNsVk1aOVYyajdaaTdCYVh6a0puUnFlVFRiX1FwVGdJ?oc=5",
          "date": "12-18 12:27"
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
      "price": 3902.0,
      "change": -253.69,
      "changePercent": -3.0,
      "high52w": 4399.32,
      "low52w": 3407.56,
      "high24h": 3902.0,
      "low24h": 3902.0,
      "high7d": 4399.32,
      "low7d": 3902.0,
      "high1m": 4399.32,
      "low1m": 3886.19,
      "volume": 34439,
      "sparkline": [
        3843.07,
        3886.19,
        4053.28,
        4280.74,
        4399.32,
        4155.69,
        3902.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-12-01 (Event 417)",
            "price": 4155.69
          },
          {
            "time": "2026-12-15 (Event 418)",
            "price": 3902.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-17",
            "price": 4399.32
          },
          {
            "date": "2026-12-01",
            "price": 4155.69
          },
          {
            "date": "2026-12-15",
            "price": 3902.0
          }
        ],
        "1M": [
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
            "price": 4155.69
          },
          {
            "date": "2026-12-15",
            "price": 3902.0
          }
        ],
        "1Y": [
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
            "price": 4155.69
          },
          {
            "date": "2026-12-15",
            "price": 3902.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Global Dairy Trade Drops 3%: What Is The Market Hiding? - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE9ySHRXYWxYanBiVDVTZFhvZURFeG1JQ3pfZTg4NmZ3VDJvZXZ5djM4M2dISUdUMlpsRktrN09DcW80Njk0MXFjOU4yQ2JOUnMzRTMyTDVPMnhiSVl6cHZzWk4tdw?oc=5",
          "date": "12-16 00:31"
        },
        {
          "title": "A review of the week past and the week ahead 30th of November - Forex.com",
          "source": "Forex.com",
          "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNRXhDdTB6RF9PTndGVkpuQ1lrOXYxcks0MzItVXJJZmpXaTA3QVhpY0FxU0xGd3p0d3V4ZE5iQlZmdTBJNVRjczZSRnpjWU1laFZ6WnBvVnIzRXNFTmVaaEp6b2ttWDQzSXhjajk5RnR5ZnlySEYtRTRCSU1XUURsTFdNQlJmandMcWhBQ2JJdHVPNHpTNXdjSG1Db3Z4ZzlyRHNjYmhnTTk?oc=5",
          "date": "12-18 04:28"
        },
        {
          "title": "Global Dairy Trade index falls for second consecutive auction - Irish Farmers Journal",
          "source": "Irish Farmers Journal",
          "link": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNZk1qaTNTZURjRF9sd05jODJYYUVocjZUQmF2VWE0TGI2S2puVzNTbDQ0andpX0c0SFhMQzJqQW1ndmRMeDRGU2JHMm9lLWl3WEFjamVwd0wzUUlxRDVxZ1YzYlVscWNfWW05ZmJWS0VyeFY2TnJSLTdxYVk2d0dZXzgzNGpNVEtjU05Kb0s2YXBybW1CemV2SUhWNVdaclM5cmNvdUZ0LWEzWGNx?oc=5",
          "date": "12-16 01:34"
        },
        {
          "title": "GDT dairy price index continues to decline - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQMXdpWjFvWEw2eER5NjFDdGZiTVBnelVJZ2lrWTVESnh0ODE4azI2SHhSUTZPcVBNYWc4NjJxVW9Vaml6R3BPRkpJZmEwSE1fVGtzMnVMVEQwa2VRNkdBTnhNM1NqWkw5Sk5ZcERxSi1YVWpveEs3NlFiMDF4M284WDcxTVc?oc=5",
          "date": "12-16 20:18"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 소폭 하락 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9hcnpDaXA0N25QTGNXNWcwUmdWdTVQaHBJWHVqTW80NzRiT05IVFltNGp2YnByRkVoaW1GdVgzX2xyaUJCYlBiWU1fUm1XamlHVDhrdUpFMENTRFhFTmVpQ1BwRVNQMlg1b2pUUA?oc=5",
          "date": "05-07 16:00"
        },
        {
          "title": "[중국발 환율전쟁] 키위달러, '숏 베팅 유망' 통화 - 뉴스핌",
          "source": "뉴스핌",
          "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9CYkptY3c3dm9PdS1FcnluQ0d5eHJPaWNQUGJIUzljZC1YYldfOUt6MzNGODJFcDlVQm44b2J2QXRjRDRGcHgyR0FUNVVTdFdiRnBqOEtzanVDczk3?oc=5",
          "date": "08-13 16:00"
        },
        {
          "title": "GDT 가격 수요 증가로 4% 상승하며 회복세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1SQUQyQUdiTzN0RExRWTgwSG1PYjBfSnc4c0szTWk3SkhzUlVZeVpKdE1qNmVhbndHR0hpSDEybGRCN0tJQlVXZzdWUXZlb2Zhejc2Vm5WaEJ0TzZMWnhKZ2cwUlJfSEU5WFZLbQ?oc=5",
          "date": "09-09 16:00"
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
      "price": 3743.0,
      "change": -112.0,
      "changePercent": -2.91,
      "high52w": 4081.0,
      "low52w": 3161.0,
      "high24h": 3743.0,
      "low24h": 3743.0,
      "high7d": 4081.0,
      "low7d": 3743.0,
      "high1m": 4081.0,
      "low1m": 3605.0,
      "volume": 28500,
      "sparkline": [
        3565.0,
        3605.0,
        3760.0,
        3971.0,
        4081.0,
        3855.0,
        3743.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-12-01 (Event 417)",
            "price": 3855.0
          },
          {
            "time": "2026-12-15 (Event 418)",
            "price": 3743.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-17",
            "price": 4081.0
          },
          {
            "date": "2026-12-01",
            "price": 3855.0
          },
          {
            "date": "2026-12-15",
            "price": 3743.0
          }
        ],
        "1M": [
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
          },
          {
            "date": "2026-12-15",
            "price": 3743.0
          }
        ],
        "1Y": [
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
          },
          {
            "date": "2026-12-15",
            "price": 3743.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Rabobank: New Zealand could again produce 2 billion kilograms of milk solids - Dairynews.today",
          "source": "Dairynews.today",
          "link": "https://news.google.com/rss/articles/CBMixAFBVV95cUxQTEhZVTRqM3VsNXdWYkhScXV3clcwaXpMZW80dmk5QTJxRmVIX3ZwR3dlQnd1VXJfZjJGOHd2OE5KOFpmalNINjYydUliV3ppUUowSGpROFRwZ000anJzSFpIUndvUEhNNC12RlVYa21mUjZGYkRmNWZsaFJkRmttckVlSGlhemw3RFZnc3Z4OTQ2UG9GQnlkWnJmaDZjbDRlMW1PLXM2bjVEaHFBUzNQVlVjODN2eEZkN182NUN2em1xNmJz?oc=5",
          "date": "12-18 09:06"
        },
        {
          "title": "Mielke Market Weekly: Eyes on Washington This Week - TheLandOnline",
          "source": "TheLandOnline",
          "link": "https://news.google.com/rss/articles/CBMizwFBVV95cUxOSlMtTXN3WVlmWXE5VzJ0ZzI3U2VuZHItWVc3ZW9xaVUzQktjRjh4OERrV08yWUg4a0J0SzRGVmhjenBTZ0lGUEU4NXd4NXVCU1NMVWFMQmhaYkx5Zk9sdTc5Skc2ajlkZDRvcWJKQW1sNGtXNjl1MXJGb1FBLV9Wc3R0UHF1UGZwcFhtX09tYXg3dF9UTlQ2V19LQ2N1SGdDdkRvNFlwU3QybHFkeTZHTWJmWTZPakpFemJfWkxFdzlua192a1k3ZzBUWmctdEU?oc=5",
          "date": "12-18 17:00"
        },
        {
          "title": "Dairy auction ends year on a sour note - NZ Herald",
          "source": "NZ Herald",
          "link": "https://news.google.com/rss/articles/CBMi5AFBVV95cUxNekZ0dU9RbWpuNkxPTE9nOG1aQVU1Y1VDRm5waVFienlBRFY1Y2VXUERKY080bU10LUs3U1F3VFlHZzhsT2FpbEVrdzVScFJGdGN6Q2RWTGtFcDZ0dGpmWm9WX0ZDNjNuYng0RXdiQVBsb1ZsaV9jc1diN09JR3lNemJpS2ZBcmZObDBzUjFxalMxbmktRWo0a1NLY3l1UzVaaHNZS0ZVWkwxLTdxVTJibzF4dHBScWI3MzA5bFpZRkhqaktVdnlrTjZrLXhtZXU3MjZwSS10cTJ3dkwxcWhNRnNtc3c?oc=5",
          "date": "12-16 05:29"
        },
        {
          "title": "Global Dairy Trade Drops 3%: What Is The Market Hiding? - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE9ySHRXYWxYanBiVDVTZFhvZURFeG1JQ3pfZTg4NmZ3VDJvZXZ5djM4M2dISUdUMlpsRktrN09DcW80Njk0MXFjOU4yQ2JOUnMzRTMyTDVPMnhiSVl6cHZzWk4tdw?oc=5",
          "date": "12-16 00:31"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 소폭 하락 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9hcnpDaXA0N25QTGNXNWcwUmdWdTVQaHBJWHVqTW80NzRiT05IVFltNGp2YnByRkVoaW1GdVgzX2xyaUJCYlBiWU1fUm1XamlHVDhrdUpFMENTRFhFTmVpQ1BwRVNQMlg1b2pUUA?oc=5",
          "date": "05-07 16:00"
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
      "price": 3981.0,
      "change": -179.0,
      "changePercent": -4.3,
      "high52w": 4187.0,
      "low52w": 2431.0,
      "high24h": 3981.0,
      "low24h": 3981.0,
      "high7d": 4187.0,
      "low7d": 3981.0,
      "high1m": 4187.0,
      "low1m": 3847.0,
      "volume": 18200,
      "sparkline": [
        3689.0,
        3847.0,
        3975.0,
        4109.0,
        4187.0,
        4160.0,
        3981.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-12-01 (Event 417)",
            "price": 4160.0
          },
          {
            "time": "2026-12-15 (Event 418)",
            "price": 3981.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-17",
            "price": 4187.0
          },
          {
            "date": "2026-12-01",
            "price": 4160.0
          },
          {
            "date": "2026-12-15",
            "price": 3981.0
          }
        ],
        "1M": [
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
          },
          {
            "date": "2026-12-15",
            "price": 3981.0
          }
        ],
        "1Y": [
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
          },
          {
            "date": "2026-12-15",
            "price": 3981.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Global Dairy Trade prices fall in final auction of 2026 - Farmers Weekly",
          "source": "Farmers Weekly",
          "link": "https://news.google.com/rss/articles/CBMirwFBVV95cUxQT1hHSlNwZEkzY243N09sb3ZURXdwTWx3MmxieWNuZEFySFVNdnRuTjR3emw1b1ZQakZ5UTFoUDU1eW0tNUJGSGd5cks5akdCbEd0OWtCQXNkN1FpR2djcUFwOHpUbUQ3TXktYVlMT0gwZEdyZGYya1pUb3dTWHZkblN3ZkhSUDZObUNzanRqOU9ZeEhnMDR6UVZhVDh0WFA1TDZQZGJVWEVON3o1M2pr?oc=5",
          "date": "12-16 05:10"
        },
        {
          "title": "GDT dairy price index continues to decline - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQMXdpWjFvWEw2eER5NjFDdGZiTVBnelVJZ2lrWTVESnh0ODE4azI2SHhSUTZPcVBNYWc4NjJxVW9Vaml6R3BPRkpJZmEwSE1fVGtzMnVMVEQwa2VRNkdBTnhNM1NqWkw5Sk5ZcERxSi1YVWpveEs3NlFiMDF4M284WDcxTVc?oc=5",
          "date": "12-16 20:18"
        },
        {
          "title": "Dairy auction ends year on a sour note - NZ Herald",
          "source": "NZ Herald",
          "link": "https://news.google.com/rss/articles/CBMi5AFBVV95cUxNekZ0dU9RbWpuNkxPTE9nOG1aQVU1Y1VDRm5waVFienlBRFY1Y2VXUERKY080bU10LUs3U1F3VFlHZzhsT2FpbEVrdzVScFJGdGN6Q2RWTGtFcDZ0dGpmWm9WX0ZDNjNuYng0RXdiQVBsb1ZsaV9jc1diN09JR3lNemJpS2ZBcmZObDBzUjFxalMxbmktRWo0a1NLY3l1UzVaaHNZS0ZVWkwxLTdxVTJibzF4dHBScWI3MzA5bFpZRkhqaktVdnlrTjZrLXhtZXU3MjZwSS10cTJ3dkwxcWhNRnNtc3c?oc=5",
          "date": "12-16 05:29"
        },
        {
          "title": "Global dairy prices fall 3 per cent at the last auction of 2026 as milk powder slides and butter hits a six-year low - https://newswire.co.nz/",
          "source": "https://newswire.co.nz/",
          "link": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOclBkSm5qOWozZTFFUUxXcEpsZTdxeDlQM3JiLXlJS2k1QW10bUpkMFlFMENfU0JESE54STBTYWw2LVp1d0JmVHhUYmxjdDBlTkNXM3JDNWZOUlZtNGNkN18tR2NyV1AtTmlSdXEzUHczY1dabE1QV0hISVlNSUZIUW1IY05falBY?oc=5",
          "date": "12-16 04:47"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 소폭 하락 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9hcnpDaXA0N25QTGNXNWcwUmdWdTVQaHBJWHVqTW80NzRiT05IVFltNGp2YnByRkVoaW1GdVgzX2xyaUJCYlBiWU1fUm1XamlHVDhrdUpFMENTRFhFTmVpQ1BwRVNQMlg1b2pUUA?oc=5",
          "date": "05-07 16:00"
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
      "price": 3843.0,
      "change": -103.0,
      "changePercent": -2.61,
      "high52w": 6868.0,
      "low52w": 3843.0,
      "high24h": 3843.0,
      "low24h": 3843.0,
      "high7d": 4205.0,
      "low7d": 3843.0,
      "high1m": 4740.0,
      "low1m": 3843.0,
      "volume": 14300,
      "sparkline": [
        4760.0,
        4740.0,
        4721.0,
        4503.0,
        4205.0,
        3946.0,
        3843.0
      ],
      "history": {
        "1D": [
          {
            "time": "2026-12-01 (Event 417)",
            "price": 3946.0
          },
          {
            "time": "2026-12-15 (Event 418)",
            "price": 3843.0
          }
        ],
        "7D": [
          {
            "date": "2026-11-17",
            "price": 4205.0
          },
          {
            "date": "2026-12-01",
            "price": 3946.0
          },
          {
            "date": "2026-12-15",
            "price": 3843.0
          }
        ],
        "1M": [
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
          },
          {
            "date": "2026-12-15",
            "price": 3843.0
          }
        ],
        "1Y": [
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
          },
          {
            "date": "2026-12-15",
            "price": 3843.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "eDairy Corp | Clarín spotlights eDairy Corp, the Canals-based group that built a digital ecosystem for the global dairy industry - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxPclVBcW1MVTZhdW9PVWNLUEtBYkc4dG8tQ0pVRVhXdGFkMTM5dkxibEN6c3A3bl90SnJhNEJUODdnUmFHcHFQbVY2dFZtZ2Z4QVAyT0FfUUI5eGE4dko0V05BNVYtZlc1dl9vUzg1a1EyQ19qajNlSl8wTTRFM3h4N3MteG5jZS10ZHdUOTkyVE50RWJPektKTTYtTFJkN05kZW5qRklNZEtIaXB1b0s0YzlINW52VFcwUlVpZ2dkQW9WaWlodEtMQVJ6clEtMXh2U3QyWHoyTQ?oc=5",
          "date": "12-18 19:37"
        },
        {
          "title": "Mielke Market Weekly: Eyes on Washington This Week - TheLandOnline",
          "source": "TheLandOnline",
          "link": "https://news.google.com/rss/articles/CBMizwFBVV95cUxOSlMtTXN3WVlmWXE5VzJ0ZzI3U2VuZHItWVc3ZW9xaVUzQktjRjh4OERrV08yWUg4a0J0SzRGVmhjenBTZ0lGUEU4NXd4NXVCU1NMVWFMQmhaYkx5Zk9sdTc5Skc2ajlkZDRvcWJKQW1sNGtXNjl1MXJGb1FBLV9Wc3R0UHF1UGZwcFhtX09tYXg3dF9UTlQ2V19LQ2N1SGdDdkRvNFlwU3QybHFkeTZHTWJmWTZPakpFemJfWkxFdzlua192a1k3ZzBUWmctdEU?oc=5",
          "date": "12-18 17:00"
        },
        {
          "title": "Butter Prices Ease in Poland, 18 Dec 2026: EUR 4/kg FCA - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMihgFBVV95cUxPcXhKU2FrdWZ0b1hOamk0bUFGZld6cFI1MmNsRWdxMVN0dUJIaFp0aXJZTldDYU82SmtvMTU3dGM4TlFjNGM0SlpDTkFWcEUzenlGZ0tDcUI2bDI1cUotdzdJbVJQVnFKT2VRcUpyQURwcWtnQkVFdVlIblFPQ2ZlenE0ODBHUQ?oc=5",
          "date": "12-18 16:45"
        },
        {
          "title": "eDairy Corp develops payment system for its global dairy marketplace - Dairynews.today",
          "source": "Dairynews.today",
          "link": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNTVlTT0NsaWJOSWpBVW5WWEJsZmdma3QtNDBvWEJzTXR6UVpFZVdfQWpYMHFwckdsMHhjZjlsdkJVcHMwZWNWLXUwVDhpeVFVbjlXb1U5VTRsT1ZuOXk4TzF0T25JUjVIOEJJTjNJZmxxYTZVa251b1d3akRMYTczTzQ5TWMxZDU1TWluRGdmbXZIS05VbXlXcnJWTnhSSTY3N1hUNTViLUNpZF92X1cw?oc=5",
          "date": "12-18 08:55"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 유제품 시세 소폭 하락 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9hcnpDaXA0N25QTGNXNWcwUmdWdTVQaHBJWHVqTW80NzRiT05IVFltNGp2YnByRkVoaW1GdVgzX2xyaUJCYlBiWU1fUm1XamlHVDhrdUpFMENTRFhFTmVpQ1BwRVNQMlg1b2pUUA?oc=5",
          "date": "05-07 16:00"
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
      "price": 1060.75,
      "change": 15.75,
      "changePercent": 1.51,
      "high52w": 1244.25,
      "low52w": 820.0,
      "high24h": 820.0,
      "low24h": 820.0,
      "high7d": 1060.75,
      "low7d": 1017.0,
      "high1m": 1080.75,
      "low1m": 1014.5,
      "volume": 10,
      "sparkline": [
        1017.0,
        1039.0,
        1032.25,
        1034.5,
        1036.5,
        1045.0,
        1060.75
      ],
      "history": {
        "7D": [
          {
            "date": "12-09",
            "price": 1017.0
          },
          {
            "date": "12-10",
            "price": 1039.0
          },
          {
            "date": "12-11",
            "price": 1032.25
          },
          {
            "date": "12-14",
            "price": 1034.5
          },
          {
            "date": "12-15",
            "price": 1036.5
          },
          {
            "date": "12-16",
            "price": 1045.0
          },
          {
            "date": "12-17",
            "price": 1060.75
          }
        ],
        "1M": [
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
          },
          {
            "date": "12-03",
            "price": 1044.75
          },
          {
            "date": "12-04",
            "price": 1040.0
          },
          {
            "date": "12-07",
            "price": 1024.75
          },
          {
            "date": "12-08",
            "price": 1014.5
          },
          {
            "date": "12-09",
            "price": 1017.0
          },
          {
            "date": "12-10",
            "price": 1039.0
          },
          {
            "date": "12-11",
            "price": 1032.25
          },
          {
            "date": "12-14",
            "price": 1034.5
          },
          {
            "date": "12-15",
            "price": 1036.5
          },
          {
            "date": "12-16",
            "price": 1045.0
          },
          {
            "date": "12-17",
            "price": 1060.75
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1054.39
          },
          {
            "time": "11:00",
            "price": 1056.51
          },
          {
            "time": "13:00",
            "price": 1058.63
          },
          {
            "time": "23:34",
            "price": 1060.75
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
            "price": 1060.75
          }
        ]
      },
      "newsEn": [
        {
          "title": "Palm Oil Prices Slip in Malaysia, 18 Dec 2026 - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMisAFBVV95cUxQTjNQOXh3M3RhbHctdGZ4aUh3UFlZTnRNSTUxcTRtcXJOenZVVzVwbWNxWDJmQnV6YTc4WTU4VGFoclIwVTBkSklGWWdTdEVHR2VJTjNPS0JmcmxVa0Jvc3h6eElUdlZTaFh6LU5TZUdnQTNZT1p6MUVLZVNjel9jY3BZVFdSaURDU3RRNS1rVUZqaEdHVndta1NwdHFEOE8wSUx1dFBqbFprSGtZLXlQWQ?oc=5",
          "date": "12-18 16:37"
        },
        {
          "title": "Palm Oil Prices Consolidate at Lows Amid Ample Stocks; Lagged El Niño Effects to Unfold in 2027 - Sunsirs",
          "source": "Sunsirs",
          "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9DUzVfeEFTWTVhdjVBSThVVUl4WW80WVcyaWZXV1NjVzVvRlhFeXc3UmNrdXliZklmcU5HSVdrTDdJMlNOdUlxSFhUdlFka2lnQzY1UVpUX1Bmbjhfenc?oc=5",
          "date": "12-18 16:39"
        },
        {
          "title": "Indonesia cuts palm oil exports by nearly 35% in October - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOOEJ6SmJGOGdGcENfcmhWeG5NczFmYzVJWktsV0paMjNuUHQyZUhTZlJTMGdXQVg5bDJDeXFGN3FfVkVlUmFjbnJWWXJDVldsb3NodjNxc1RjSXA4VEpsdWs2Qk84N25qV2thUzJoNlpwakZ3ZGlqdVFraXBNQ0dPNEpFOHBIaVNlNnYwNFNEX0g2bG5Ienc?oc=5",
          "date": "12-18 18:57"
        },
        {
          "title": "CPO Futures End Higher Tracking Stronger Soybean Oil Prices - BernamaBiz",
          "source": "BernamaBiz",
          "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBnZTdaWmRUUVlibUtVUGFpMFNhdUpLMnQwSFUya2lLVklSOElJTXVLZk9IQnU3REhaTHdTNlppOUhSQnlSUmF1djJvM1A5MGZDQ3VqTQ?oc=5",
          "date": "12-18 01:15"
        }
      ],
      "newsKr": [
        {
          "title": "‘슈퍼 엘니뇨’ 덮친 식품업계…내년 원가 방어 총력전 - 이데일리",
          "source": "이데일리",
          "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxPbkIyajhvY09zMGJfYWJvNG1TdTFVZll0NG5kLWVOc0pYTWI0NFJ1LVc3VlpQSmQ2WURaVDhaaGdrMmhmMjRBVTdib1o5cGhwQ1QxZlJoNEFKaEd2NGVWWlNJNmMxVnk5THBOWUxmRk1mS0FCektiU0V6TkljZ3RnRQ?oc=5",
          "date": "12-16 15:17"
        },
        {
          "title": "기후변화가 인플레이션 부른다…음식료주 다시 주목 받나 - 핀포인트뉴스",
          "source": "핀포인트뉴스",
          "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE0wUmJmTU5tcU5ya2c2Q3k1VkxKTEJBUVdkZVFOM0xRdGVfNWthQVVSU1FYT25MaWdZRVg5ZFRSc2phaVUzUHluWG4zdXJGdXF0UldqcUdnai11b3oxSGozWVpCcEtQOWs3OUlaTno3OGktZWfSAXdBVV95cUxPNVUtUnNFZFRHdS1KWkdkbjR6YmJnOXluOVN0UnE3c1F3cUlON1B1TEVPM0lIQnl6N0w5T0g5RWh2VUFmRnQ3Y3RCVzNSbURMVnY4eVFOWWstdnhwS0FWODZ4Vl9XdUh1Q2xmQVlSY05tS3pZRWtPNA?oc=5",
          "date": "12-18 08:36"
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
            "date": "12-12",
            "price": 1930.0
          },
          {
            "date": "12-13",
            "price": 1931.93
          },
          {
            "date": "12-14",
            "price": 1933.86
          },
          {
            "date": "12-15",
            "price": 1935.79
          },
          {
            "date": "12-16",
            "price": 1937.72
          },
          {
            "date": "12-17",
            "price": 1939.65
          },
          {
            "date": "12-18",
            "price": 1941.58
          }
        ],
        "1M": [
          {
            "date": "11-19",
            "price": 1930.0
          },
          {
            "date": "11-20",
            "price": 1930.96
          },
          {
            "date": "11-21",
            "price": 1931.93
          },
          {
            "date": "11-22",
            "price": 1932.9
          },
          {
            "date": "11-23",
            "price": 1933.86
          },
          {
            "date": "11-24",
            "price": 1934.82
          },
          {
            "date": "11-25",
            "price": 1935.79
          },
          {
            "date": "11-26",
            "price": 1936.76
          },
          {
            "date": "11-27",
            "price": 1937.72
          },
          {
            "date": "11-28",
            "price": 1938.68
          },
          {
            "date": "11-29",
            "price": 1939.65
          },
          {
            "date": "11-30",
            "price": 1940.62
          },
          {
            "date": "12-01",
            "price": 1941.58
          },
          {
            "date": "12-02",
            "price": 1942.54
          },
          {
            "date": "12-03",
            "price": 1943.51
          },
          {
            "date": "12-04",
            "price": 1944.48
          },
          {
            "date": "12-05",
            "price": 1945.44
          },
          {
            "date": "12-06",
            "price": 1946.4
          },
          {
            "date": "12-07",
            "price": 1947.37
          },
          {
            "date": "12-08",
            "price": 1948.34
          },
          {
            "date": "12-09",
            "price": 1949.3
          },
          {
            "date": "12-10",
            "price": 1950.26
          },
          {
            "date": "12-11",
            "price": 1951.23
          },
          {
            "date": "12-12",
            "price": 1952.2
          },
          {
            "date": "12-13",
            "price": 1953.16
          },
          {
            "date": "12-14",
            "price": 1954.12
          },
          {
            "date": "12-15",
            "price": 1955.09
          },
          {
            "date": "12-16",
            "price": 1956.06
          },
          {
            "date": "12-17",
            "price": 1957.02
          },
          {
            "date": "12-18",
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
            "time": "23:34",
            "price": 1930.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "RBD Coconut Oil Price: 2.52 USD/kg (Dec 2026) - Tridge",
          "source": "Tridge",
          "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE0tYXlXRkpKN2UwdUEyVjNqcF9qZUtQSHJhc2hhcXpBY1Zmbms2bEM1LWdmTUREYjRHLWdZc19WN3hVRmNQWXVLMGx4NGIyVFQ1VHNPclRUZHdIenVILXlKZzQweC0?oc=5",
          "date": "12-13 17:00"
        },
        {
          "title": "Palm Oil Market Split as Palm Kernel Oil Rallies and Palm Oil Slips - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOdHoycFloblRNRmZjWmFBTjAzUmhsX0R2WHo2WklDQllNTGtKNmpvN2hTMmtHcVpTOTZwM2VXMllMLVktMjRSYnNqLUFRYWF6eHNidVlZWW5rRG1iOWN5R1Q0VmlXWjN2aDFpNWlCLWRtZzE4ai10MHZpMXRuSnZma21fZHVZQnV1bExweE1EaEZ0Yms?oc=5",
          "date": "08-06 16:00"
        },
        {
          "title": "European veg oils edge up on global soft oils strength and laurics ease on week - Fastmarkets",
          "source": "Fastmarkets",
          "link": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxPZE9ISjl5aHZqbERXT2t2UnRXNU9ucUNnRVJNLTVpX2h6eHByWWZtMDZkaE9aT0ozOVI4Z1A2YkY4c1FEYWNGbHgwUUxaMlY1cXkyeXJiZGI3NzZ2Yk9aazdrbFg3SURYVEY5OThCeHl0YXd4VkZvMzVNajFmR1c2T0p4ZVU2dVlwVm5hWThIYnpSTFluRzF3aTBGNkVEN0MzV1lrVktOZzM5blJMUkNIRmhuczVqUF9n?oc=5",
          "date": "04-27 16:00"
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
          "title": "DS단석, 말련 ‘POC 2026’ 참가…원료 조달·기술·영업 교류 집중 - 에너지신문",
          "source": "에너지신문",
          "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE5Fdkl0cW1Ldi1RRmZZYnNTeFl3Ukc5TVVRZUQzM2M3OHB0dW02R29wc2RxMWxtR2tDb21aTzlyRWlyR3BlRmhVX1RMVzJOMTJqOFF2TTBidVZNZkN1ZnM3N1R2MlN3elBwMi1vM2ZXTjE0UQ?oc=5",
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
      "price": 1345.03,
      "change": -8.17,
      "changePercent": -0.6,
      "high52w": 1587.7,
      "low52w": 1308.56,
      "high24h": 1349.68,
      "low24h": 1335.27,
      "high7d": 1353.2,
      "low7d": 1317.1,
      "high1m": 1353.2,
      "low1m": 1311.71,
      "volume": 0,
      "sparkline": [
        1317.1,
        1325.91,
        1323.32,
        1323.24,
        1340.89,
        1353.2,
        1345.03
      ],
      "history": {
        "7D": [
          {
            "date": "12-10",
            "price": 1317.1
          },
          {
            "date": "12-11",
            "price": 1325.91
          },
          {
            "date": "12-14",
            "price": 1323.32
          },
          {
            "date": "12-15",
            "price": 1323.24
          },
          {
            "date": "12-16",
            "price": 1340.89
          },
          {
            "date": "12-17",
            "price": 1353.2
          },
          {
            "date": "12-18",
            "price": 1345.03
          }
        ],
        "1M": [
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
            "price": 1325.58
          },
          {
            "date": "12-04",
            "price": 1316.39
          },
          {
            "date": "12-07",
            "price": 1315.91
          },
          {
            "date": "12-08",
            "price": 1311.71
          },
          {
            "date": "12-09",
            "price": 1317.26
          },
          {
            "date": "12-10",
            "price": 1317.1
          },
          {
            "date": "12-11",
            "price": 1325.91
          },
          {
            "date": "12-14",
            "price": 1323.32
          },
          {
            "date": "12-15",
            "price": 1323.24
          },
          {
            "date": "12-16",
            "price": 1340.89
          },
          {
            "date": "12-17",
            "price": 1353.2
          },
          {
            "date": "12-18",
            "price": 1345.03
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1336.96
          },
          {
            "time": "11:00",
            "price": 1339.65
          },
          {
            "time": "13:00",
            "price": 1342.34
          },
          {
            "time": "23:34",
            "price": 1345.03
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
            "price": 1353.2
          },
          {
            "date": "2026-12",
            "price": 1345.03
          }
        ]
      },
      "newsEn": [
        {
          "title": "What's driving US Dollar vs Korean Won higher today? - Traders Union",
          "source": "Traders Union",
          "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxNbFZTajJlNG5qM21uRjA2X09vcFA4Nks4aS1zVDZjSWtLR0ZmbVpNWWh1LXNTVlZfUkZmVW1uaUhQNXh1dmdyaUhodGdNSmdZUWV0Mkg3aDVDSUMtNlZMeWlhTnBMbTZsOGFsMXdiTWFBaVdJS2wwR2x3ZmJrNWxVYVFFRQ?oc=5",
          "date": "12-18 20:18"
        },
        {
          "title": "Korean Won: Scope for some respite against US Dollar - OCBC - FXStreet",
          "source": "FXStreet",
          "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxPSjc2R19rNk5ENWFfV1NBUWozaVRzYUxDaVFtN3RhNk1WODBIcHFNTjJJMWVUVlVkd1ZSeTdZclNhdHNKZXh5cFAyOHlKSFJjWklRbjYyakp0bU00LUNQN2JkejVLRElGT1ZSb3pMYmhDUWtqSUdOYUtnQjZnM3RhUFJNN0dSMzVrRF9VMnZ0eWh3R3BFNWR1YVY1U2VxS0RE?oc=5",
          "date": "12-18 00:22"
        },
        {
          "title": "Asia FX: Yen extends rebound after BOJ hike as dollar retreats from 21-month high - Investing.com",
          "source": "Investing.com",
          "link": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPajU5blNoRmdnV0NpXzR0eEJQUjVzSjBVeGRneEotMXhURFB4R045RGVNVXdSb3ZkakZWeFZibTdOU1NyOVh3em5LelJMTE9BenRvMFhPdXlVVlRCMEV1R3V5UlVvY21zWEpNZC1kOFRFZUtFb1VpMEV2M0JOTWFtcnVLSHB3bXJ6NTBqa185NDlsbjloNlJvQWs3N2RCUUdfdzVzN3JvTmdXQ2ZRdVR4Qm5fN1l2TVgzcXhDcVY4UnpmTTA?oc=5",
          "date": "12-18 17:06"
        },
        {
          "title": "U.S. Dollar Index (Derivatives) to South Korean Won Price Today | Live DXY to KRW Converter & Exchange Rate - CryptoRank",
          "source": "CryptoRank",
          "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE4xM2tQM1RpY014YUtWYmU2QUs4Vjl1VWdSS25ldWgtbnM2Vk12dGg3cGVHcmJKbnpvWlJjX28xdlI0dVdDczNyUGh5dW1QUjFfRGp2QjhHM1R6ZWp6ZWxwVXktLU0wQkdTT0g4?oc=5",
          "date": "12-17 15:57"
        }
      ],
      "newsKr": [
        {
          "title": "[환율 전망] 산타 랠리 기대에 환율 1,340원 전후 등락 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5FZ3JHWDZqblVOcExNQlJfRkc1Z19sZk1JXzFXNFRzYkhuenE3ZjZ3NkVVS0dXcVluV1o3YjhSaUdVdU5fRldLcXdNSzh3OVk3aVhIUFlLYkR5dVNTeEg4VQ?oc=5",
          "date": "12-18 08:25"
        },
        {
          "title": "기술주 위험선호에 엔화 강세까지⋯\"1330원 초까지 저점 낮출 것\" [환율전망] - 이투데이",
          "source": "이투데이",
          "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE82LWNMN0tCNUdCcFg2MmptVGJOdVZtNlFmdEdSSDBfRVVPcXdELU4yTWpJVXNEQms3b3dDTzNCM0U4TzdRSHVFWkR4MnFzbk9hbXNfbg?oc=5",
          "date": "12-18 07:54"
        },
        {
          "title": "美 기술주 랠리에 강달러 주춤…환율 1330원대 전망[외환브리핑] - 이데일리",
          "source": "이데일리",
          "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQcGd4T0xqT0IxcHptMjdCOFNIa3Z3Q05FVEgybWZJVDBrczFMNDhObVF0N1EtejkwWkVKVC1qNDZYZDdfWG9reDdpLWJRaDNLcFdwQmFjNlZCLVlQMFg2LS02VXB0dnc2VXA2SjZqRExiX1ZVR2g4STZnNnlsb3l5dg?oc=5",
          "date": "12-18 08:06"
        },
        {
          "title": "[환율 전망] 역외 달러화 초강세에 1,350원대로 반등 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5nbm5Dc09OWnprdHNWT0k5VjVnQTA5WGwwNV9kdlVDeFFSZDh5M0hVTFFGcjdUV2dTN21ZNmdRUkdhTXZRYmlBUUlOTnZobHh1SGYxSGx2Zm1hNjZCWnlvWQ?oc=5",
          "date": "12-17 08:30"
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
      "price": 1436.6,
      "change": -7.61,
      "changePercent": -0.53,
      "high52w": 1807.42,
      "low52w": 1382.29,
      "high24h": 1445.5,
      "low24h": 1431.9,
      "high7d": 1444.21,
      "low7d": 1382.29,
      "high1m": 1473.29,
      "low1m": 1382.29,
      "volume": 0,
      "sparkline": [
        1434.03,
        1428.44,
        1382.29,
        1421.96,
        1442.48,
        1444.21,
        1436.6
      ],
      "history": {
        "7D": [
          {
            "date": "12-10",
            "price": 1434.03
          },
          {
            "date": "12-11",
            "price": 1428.44
          },
          {
            "date": "12-14",
            "price": 1382.29
          },
          {
            "date": "12-15",
            "price": 1421.96
          },
          {
            "date": "12-16",
            "price": 1442.48
          },
          {
            "date": "12-17",
            "price": 1444.21
          },
          {
            "date": "12-18",
            "price": 1436.6
          }
        ],
        "1M": [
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
            "price": 1436.61
          },
          {
            "date": "12-04",
            "price": 1425.79
          },
          {
            "date": "12-07",
            "price": 1424.56
          },
          {
            "date": "12-08",
            "price": 1425.23
          },
          {
            "date": "12-09",
            "price": 1430.5
          },
          {
            "date": "12-10",
            "price": 1434.03
          },
          {
            "date": "12-11",
            "price": 1428.44
          },
          {
            "date": "12-14",
            "price": 1382.29
          },
          {
            "date": "12-15",
            "price": 1421.96
          },
          {
            "date": "12-16",
            "price": 1442.48
          },
          {
            "date": "12-17",
            "price": 1444.21
          },
          {
            "date": "12-18",
            "price": 1436.6
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1427.98
          },
          {
            "time": "11:00",
            "price": 1430.85
          },
          {
            "time": "13:00",
            "price": 1433.73
          },
          {
            "time": "23:34",
            "price": 1436.6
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
            "price": 1444.21
          },
          {
            "date": "2026-12",
            "price": 1436.6
          }
        ]
      },
      "newsEn": [
        {
          "title": "EURUSD/KRW Price: Convert Euro (Derivatives) to Korean Won - Crypto.com",
          "source": "Crypto.com",
          "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9tRGR3QW5saGhfZEdnY2lvVHVxTkhqZTllSVRMVjBCRG56a1pvZm1GLXE5QWUxdGpxb3FBZFhCQVllQ0hzTFgtZmdvODBFOUJZZE1LRXBaVVFNUkJv?oc=5",
          "date": "12-17 20:22"
        },
        {
          "title": "EUR/USD - CME Group",
          "source": "CME Group",
          "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5TOHhsc003RkJFbkd3V1RWbUhmY1BacUR5anNONTZiR29xbmZ2Umx0RDVWNEdwRWZmY2EyNUloclZXYVZLWWVTTGNNYjRwNFB1NHJ1Zk5kbWExZGs?oc=5",
          "date": "12-16 05:59"
        },
        {
          "title": "CBA currency exchange rates (18.12.2026) - Report.az",
          "source": "Report.az",
          "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9JTkJiRHBnX3ZrQlIyVW44bTExNEdLOTgwSDRHbTEyVVk3VERXQ2cxbExabV9hb3FidWt0aDZoc2FKdmRGb3cyVmMwRHo4ZnQ4QTlnRDdJLUV0dHlOSllOMWJ2S0V1bHRVR2VnbldEOXlHMVJ1V1E?oc=5",
          "date": "12-18 14:15"
        },
        {
          "title": "Nepal Rastra Bank Sets Foreign Exchange Rates - Ratopati",
          "source": "Ratopati",
          "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQYkE2NzdpX3lCM1dMbVZwUGxDZy1SZXhXNFdDZVdHbHE5UmNBYU9MYWphajRsWmdEU3dBRzJXUGw5WXZ1TjFuZks0Y002TWl6WTR6ZW1tVkNzbnNHc0R4WEEtb0lpNzAtU3RDdUZNdm5KXzJsSnVfYU9lTk1CYTQ3bHl0clc?oc=5",
          "date": "12-18 04:02"
        }
      ],
      "newsKr": [
        {
          "title": "[환율 전망] 산타 랠리 기대에 환율 1,340원 전후 등락 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5FZ3JHWDZqblVOcExNQlJfRkc1Z19sZk1JXzFXNFRzYkhuenE3ZjZ3NkVVS0dXcVluV1o3YjhSaUdVdU5fRldLcXdNSzh3OVk3aVhIUFlLYkR5dVNTeEg4VQ?oc=5",
          "date": "12-18 08:25"
        },
        {
          "title": "“내년 환율·금값 어디로”…NH선물, 2027년 금융시장 전망 - 디지털데일리",
          "source": "디지털데일리",
          "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1MdFo3T3dXMVBpLTF0SnJjZGZCaUZmMi1TS0JEdkNtakFZMm11TkQzbkVyd2pkNy1xZkl6MkJ0d2JnVm1yZWhmcGpFOGtJUlB4bmktVkYyVnQ0dFZIMHNLZVcxcjk?oc=5",
          "date": "12-18 10:05"
        },
        {
          "title": "NH선물, 내년 환율·금·원유 전망…기업 환리스크 전략 제시 - 뉴스핌",
          "source": "뉴스핌",
          "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFB5RmdsbVpwYWJRbTVmandkSWJ2akVRMlp1aTRXSDRSQVg2NnBrTUdyVzVkM0FGRjBHMDU0akNOQzBKYWFNMzRpcERHalUwaUNkaEF0VEdKN2hVeVE1?oc=5",
          "date": "12-18 09:52"
        },
        {
          "title": "美 기술주 랠리에 강달러 주춤…환율 1330원대 전망[외환브리핑] - 이데일리",
          "source": "이데일리",
          "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQcGd4T0xqT0IxcHptMjdCOFNIa3Z3Q05FVEgybWZJVDBrczFMNDhObVF0N1EtejkwWkVKVC1qNDZYZDdfWG9reDdpLWJRaDNLcFdwQmFjNlZCLVlQMFg2LS02VXB0dnc2VXA2SjZqRExiX1ZVR2g4STZnNnlsb3l5dg?oc=5",
          "date": "12-18 08:06"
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
