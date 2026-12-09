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
  "fetch_status": "success",
  "last_updated": "2026-12-09 23:00:40",
  "weekly_report": {
    "title": "[2026 Week 50 Report]",
    "week_number": 50,
    "week_date_range": "2026.12.07 ~ 2026.12.11",
    "weekly_price_title": "[W50 주요품목가격]",
    "date": "2026.12.09",
    "report_date": "2026.12.09, 23:00",
    "top_gainer": "로부스타 커피 : $2,777.00 (▲2.21%)",
    "top_loser": "GDT 버터 : $3,946.00 (▼6.16%)",
    "weekly_price_list": [
      "코코아 : $5,386.00 (▲6.23%)",
      "아라비카 커피 : $5,995.46 (▲0.15%)",
      "로부스타 커피 : $2,777.00 (▼6.61%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,014.50 (▼3.94%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "other_commodities": [
      "코코아 : $5,386.00 (▲6.23%)",
      "아라비카 커피 : $5,995.46 (▲0.15%)",
      "로부스타 커피 : $2,777.00 (▼6.61%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,014.50 (▼3.94%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "fx_usd": "1,319.68원 (▲7.97원)",
    "fx_eur": "1,435.90원 (▲10.67원)",
    "news_category": "오늘의 주요 헤드라인",
    "news_title": "오늘(12월 9일) 커피 가격: 로부스타 가격이 3년 만에 최저치를 기록했고, 국내 커피 가격도 급락했습니다."
  },
  "daily_briefing": {
    "title": "[2026 Week 50 Report]",
    "week_number": 50,
    "week_date_range": "2026.12.07 ~ 2026.12.11",
    "weekly_price_title": "[W50 주요품목가격]",
    "date": "2026.12.09",
    "report_date": "2026.12.09, 23:00",
    "top_gainer": "로부스타 커피 : $2,777.00 (▲2.21%)",
    "top_loser": "GDT 버터 : $3,946.00 (▼6.16%)",
    "weekly_price_list": [
      "코코아 : $5,386.00 (▲6.23%)",
      "아라비카 커피 : $5,995.46 (▲0.15%)",
      "로부스타 커피 : $2,777.00 (▼6.61%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,014.50 (▼3.94%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "other_commodities": [
      "코코아 : $5,386.00 (▲6.23%)",
      "아라비카 커피 : $5,995.46 (▲0.15%)",
      "로부스타 커피 : $2,777.00 (▼6.61%)",
      "GDT 지수 : $4,020.00 (▼8.62%)",
      "GDT 전지분유 : $3,855.00 (▼5.54%)",
      "GDT 탈지분유 : $4,160.00 (▼0.64%)",
      "GDT 버터 : $3,946.00 (▼6.16%)",
      "팜유 : $1,014.50 (▼3.94%)",
      "라우릭 오일 : $1,930.00 (▲0.35%)"
    ],
    "fx_usd": "1,319.68원 (▲7.97원)",
    "fx_eur": "1,435.90원 (▲10.67원)",
    "news_category": "오늘의 주요 헤드라인",
    "news_title": "오늘(12월 9일) 커피 가격: 로부스타 가격이 3년 만에 최저치를 기록했고, 국내 커피 가격도 급락했습니다."
  },
  "lastUpdated": "2026-12-09T23:00:40.318745+09:00",
  "usdKrwRate": 1319.38,
  "eurKrwRate": 1435.9,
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
      "price": 5386.0,
      "change": -1.0,
      "changePercent": -0.02,
      "high52w": 6675.0,
      "low52w": 2798.0,
      "high24h": 5532.0,
      "low24h": 5378.0,
      "high7d": 5390.0,
      "low7d": 5097.0,
      "high1m": 5390.0,
      "low1m": 4742.0,
      "volume": 7375,
      "sparkline": [
        5097.0,
        5324.0,
        5246.0,
        5318.0,
        5390.0,
        5387.0,
        5386.0
      ],
      "history": {
        "1D": [
          {
            "time": "09:00",
            "price": 5353.68
          },
          {
            "time": "11:00",
            "price": 5364.46
          },
          {
            "time": "13:00",
            "price": 5375.23
          },
          {
            "time": "23:00",
            "price": 5386.0
          }
        ],
        "7D": [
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
            "price": 5386.0
          }
        ],
        "1M": [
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
            "price": 5386.0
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
            "price": 5387.0
          },
          {
            "date": "2026-12",
            "price": 5386.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "Dollar Strength and Soaring ICE Inventories Weigh on Cocoa Prices - TradingView",
          "source": "TradingView",
          "link": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxNa3NRVnVmdUdGaXJWY0ZiN0lUbV9EZEtQUW15TWZrWGctOUdYNW55WmVjRXNzMk5fME9Ub2ttZldoY0RuVjhxOWVtZ1FjRldqLU9ULXpzdkllWjVtWGZnTlg2YVZRVjFzZFJibWUxNk9SQ0YtSUJRa1ZTekhxNnVQM2c1aVdqa2VTZWZZXzlHUGVfLV9HODVDRVY3R1ZqdkNjM0ItemY0ZjJzVHRoNFlEcFFwTGV1clM2T2VidlB2OEplQQ?oc=5",
          "date": "12-09 04:21"
        },
        {
          "title": "Akanda Corp. Closes $12.0 Million Underwritten Public Offering of Series A Convertible Voting Preferred Shares - Nasdaq",
          "source": "Nasdaq",
          "link": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxOeXZrSXdfRk83RTlLaWp2VHdJWGl5OEZzZkwxOTRBMG9sM1R2amxtVjE2ekpELWxHcHVMVHJPNWlUN0xPX0Z0cGNKY0ZqNGZINHFOTzNVWGNqRHI1RzZLQnhMTDFEOFlrQTZRWmRvbnRpWm91QnF5WHByOV9SUHRrdmUxZGUxVElhTDZzY2JSNHlSVV9OSzRHSkQxZE5vU0dwM0R6MjJqOW5Jd3dvc3BMRjh6bUh6Mk5q?oc=5",
          "date": "12-09 11:58"
        },
        {
          "title": "Barry Callebaut appoints industry heavyweight as cocoa pressures mount - Confectionery News",
          "source": "Confectionery News",
          "link": "https://news.google.com/rss/articles/CBMizgFBVV95cUxQTU12eHR0NjBsaVhtYjBYeHd3ekR0US1IT3M2Nms5UzZNMG5mcGhNMTh1SFo3M1R0c1Y4cGQ4em0wWVBiYkl3cjNzRmRkbk9Nc0VuX2ltV2FRU29FNFBILVE4Ym9mZDlqOE03WnFpVlRZTjBCc1ZlVFZ1cHlJb19zRkpSdEYtVXpSOXpBWDdkVTEwSEVueEIwZWtUclBGSWU0R0Rab0p1a2hRMU5GcS01dVlxb01GS3Fla3BzU1BNRmVEci1iZ3BTNGxYZEl4UQ?oc=5",
          "date": "12-08 23:02"
        },
        {
          "title": "⚫Commodity Wrap: Oil, TTF Gas, Platinum, Cocoa (08.12.2026) - XTB.com",
          "source": "XTB.com",
          "link": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPTE5mQVJVaVg4WWZlay14U0tJY1lUeGZUVDJMSDJPOWtCNVpVNlQwcWRkaTBqeGhldTdkMkRZcW1CbFJWcjY3eTFtdWlKOGkwNzB5S0RoUExrLUZwS1lGWEJDX0Nzd3dYc2pJcHcwU0lhbzlqV2ZfWnZ3aG42TlBjYXFmTEoycGZQVXpQZHJVclhNelpta0I1dU1vNzViWU9Jb2tNR2NrSTVJeEt6UXc?oc=5",
          "date": "12-08 22:06"
        }
      ],
      "newsKr": [
        {
          "title": "기후위기에 초콜릿값 오르자 ‘은근슬쩍’ 용량 줄이는 해외 기업들…국내는? - 뉴스;트리",
          "source": "뉴스;트리",
          "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFB1VlBWMExuQ0tBQkRYb180enlHQWxYbTNrWkFFVXdtMXZiNTFEMlc3QjVxRTFtMTlPdFpoRG9kTDVkaXhuYjJSYlhkbDN1ZUFXZlI3SWpuWlFDcWtTN29uQ2dR?oc=5",
          "date": "12-09 16:04"
        },
        {
          "title": "오렌지주스 6% 급락·대두유 3% 하락…식품주 원가에 미칠 영향 얼마나? - 핀포인트뉴스",
          "source": "핀포인트뉴스",
          "link": "https://news.google.com/rss/articles/CBMid0FVX3lxTE02U05sT2F3YWVweTk0bGtCekxLSXdZMC1iMXJGYkk1cmlFUVZIMTVrWXIzYkx5V1MtdXczRGpUVXVXNUFLLWgyeVBWWHpNUFVjQUZKQ19tVzlPZnBEUHRxZzkzQjZxQ25oTi1uczJxR3pOaXRxTVIw0gF3QVVfeXFMTTZTTmxPYXdhZXB5OTRsa0J6TEtJd1kwLWIxckZiSTVyaUVRVkgxNWtZcjNiTHlXUy11dzNEalRVdVc1QUstaDJ5UFZYek1QVWNBRkpDX21XOU9mcERQdHFnOTNCNnFDbmhOLW5zMnFHek5pdHFNUjA?oc=5",
          "date": "12-09 05:07"
        },
        {
          "title": "오늘 12월 9일 농산물: 커피 가격 계속 하락 - Laodong.vn",
          "source": "Laodong.vn",
          "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxPbWc2ck1yYmV1U2Z3ZW5KS2VVT0hwX01aYjFmWXpESE81Qld3RkhybmVGYm9CNDN4SzJtM1NLX2lZanFGdHhzSGFQdnA5WGNpNFlINGZSd21PT0VRRlhoeEU3VmR0ZExYbTVyVVdfMEthd2IxZkxlY3JUSHZrdzIwYm9qc3o2bkxsZGl6SVhDR1BkUEl2YjAyTw?oc=5",
          "date": "12-09 18:32"
        },
        {
          "title": "메리츠증권 \"KT&G·삼양식품, 2027년 음식료주 이끈다…해외 공장이 성장 열쇠\" - 핀포인트뉴스",
          "source": "핀포인트뉴스",
          "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5zQWp6Z1ZPVmptNjVVU3NMbjV2azN6czZkVk1pcHBoM0RTZndfWlpGaE0wdjg3dm9hbmZMYmJ0ejU0MGxMek8xbVBqUGVqQ3Mzbk16UVZoYlo0MmMwZVV4ZU9yRHNNOHVqc1JkZHd3bXZ0cVU?oc=5",
          "date": "12-08 16:37"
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
      "price": 5995.46,
      "change": -37.48,
      "changePercent": -0.62,
      "high52w": 8982.72,
      "low52w": 5350.61,
      "high24h": 6070.42,
      "low24h": 5938.14,
      "high7d": 6070.42,
      "low7d": 5891.85,
      "high1m": 6318.44,
      "low1m": 5891.85,
      "volume": 4255,
      "sparkline": [
        5891.85,
        5960.19,
        6070.42,
        5995.46,
        6020.82,
        6032.94,
        5995.46
      ],
      "history": {
        "1D": [
          {
            "time": "09:00",
            "price": 5959.49
          },
          {
            "time": "11:00",
            "price": 5971.48
          },
          {
            "time": "13:00",
            "price": 5983.47
          },
          {
            "time": "23:00",
            "price": 5995.46
          }
        ],
        "7D": [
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
            "price": 5995.46
          }
        ],
        "1M": [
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
            "price": 5995.46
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
            "price": 6032.94
          },
          {
            "date": "2026-12",
            "price": 5995.46
          }
        ]
      },
      "newsEn": [
        {
          "title": "Arabica Coffee Prices Recover as the Dollar Weakens - Barchart.com",
          "source": "Barchart.com",
          "link": "https://news.google.com/rss/articles/CBMimwFBVV95cUxPZTFSa1pDdUNrUjZLWUN2dFk3eVl6TWRjTUd1NTBpLVlHalBOcUNKdHBXb25RVlRMdVRTX2VtcUg2a3BWM2Y5TktvSlhBSUhtMEJ4YThydzE1a3NCTEtyd0c1ZkpqMEczNmFOSkhXOTBwOEZfNWhjOC1lbndCaXZqaUQwUUFwUEdfdGRXRElGQm4xZk10dmlHMXFESQ?oc=5",
          "date": "12-08 01:50"
        },
        {
          "title": "Climate warming projected to cut Guatemalan specialty coffee quality and prices - Bioengineer.org",
          "source": "Bioengineer.org",
          "link": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQU2F6b1l6Vjh5U2JFSXUwb3FfSFdIY1ZsVWRfQmJ0SHliSlZRZnFfbzEzMWNQYjh2WENSSEF2NkpFNGhLaEhIZWpMLUpGS3B2WWtSX3ZnYjhxQThuTE5LeFdGOERrdHNVYXBJZk1LWFg2RXE4T3RSN0YzeFI5UGd1bUJ2WENEYmhHOFloXzQxU3E0dHhsUHNnczRJT3NDRUpnQklhZm5ZQQ?oc=5",
          "date": "12-08 07:07"
        },
        {
          "title": "Today's robusta coffee prices (December 9th) hit a 3-year low, with the downward trend unlikely to continue; China's trade surplus is heading towards a new record. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMi3gFBVV95cUxPS251cWVxZi1PMVVvOHVwVFhXWE9uSmZ0eE1Gc0FmcjI3YnpQWUExS0pGbndvUmg5UUFhSmtVOHJ2V1NvZDRvNDh6aTJkcDZVbFhuYUhKU0VaaXltc2lTTVdWdHlnQ3Q0R3BGNDl3SEFTODRqREloeHlmWTAwQldxc3FXMUhvbHpfY3lzSm5IckI2Q3VaVlU2YTdUZ1pZLW5EVm81U2hUOHY4d3JhS3NJTGlGYzdUaHZ1X2NKckZZOXAtWGE0RVN4N1VJZ0d1TkR4RzNzNS0zQmlTdjYteXc?oc=5",
          "date": "12-09 16:03"
        },
        {
          "title": "Today's agricultural news (December 8): Robusta and Arabica coffee prices fall on both international exchanges. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxPLW1oYW40REFNTzdNdGEyVGZqT0kyZm44TTRxQTFhaGhxYVMzQU05TXdwSU1HSWptLTdVZnZzZDh2ZkNzWFZZZWZFRnBRSkNQNWp3YXZ5S1dWZWVMMS1aN0JpTVJoWnZoRnBqaHE3N2FfczlYY0tYZHUtcFIwSHptbjlGYlFqZ1RkYjlEbXdXRGRhNXpsalc0WFBCX3BZRG85UkFRaFM0R291Y0g0dWxlTlp4TDFic0k0azk2SWk0TlFKUQ?oc=5",
          "date": "12-08 10:11"
        }
      ],
      "newsKr": [
        {
          "title": "오늘(12월 9일) 커피 가격: 로부스타 가격이 3년 만에 최저치를 기록했고, 국내 커피 가격도 급락했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQdm9JVEo1dEJ6TDVJaHJrRTZHeG9UanNEZDJ5eE1WX29fSXYtYjBqNWFZSzFrQk03eW9xZnRZcTZGb2FTRnlZS2Z5c1BLVVJ6UEhUVVduXzJnZk82Ukp2YVprYUFRUXlMdUwzTDYyQUtSRTdURjJtTkVHeFRtQk1aeXI0WlllS2labUk2RW5BWXdXSU13NWpFbUNmWjF3NXNYVEtBZG5QSmFqdw?oc=5",
          "date": "12-09 20:48"
        },
        {
          "title": "[AI 카드뉴스] 온도 1도 상승하면 커피 가격은 얼마나 오를까? - 뉴스핌",
          "source": "뉴스핌",
          "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5lMEtoQnhwQkx6WlZ4ckJHdXpNcTItVkpQZmdCS19GaEN0bGkyc2xWa2JUMGRmSTFPLTNOcGhrN3Rwek1QMkhGVlE5ajN3dFdUeDR0NDdyRnNJWjJO?oc=5",
          "date": "12-08 13:22"
        },
        {
          "title": "오늘의 농업 뉴스(12월 8일): 로부스타와 아라비카 커피 가격이 국제 거래소 모두에서 하락했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxQSE0xZFJVZG1Ea1V2SEVsbFYwS1g2STZMWTdmd2dUNEtERlpEeXl3YTNfQ3cxbXV5eEJfTEhxQmJ5NnBVcC0yaU1QbTZXSmNwTVFqX2U4VnJqdjUtNkpZVHdvdUxIRlBQTUFweHNEUFZuZmx5WS1yT05kSC1ZTGVxZ1J6ZnZXRHpVcEFuRnZFX0lVRGhoWEFqdUhXLVhrSU83dFA1ejZCOHB5TktoWkFUcGVtZkpIUFIxdWlpVS04ZHRBZw?oc=5",
          "date": "12-08 11:01"
        },
        {
          "title": "[농산물/커피] 베트남 풍작·브라질 증산 전망에 로부스타 커피 3일 연속 하락 - 굿모닝베트남미디어",
          "source": "굿모닝베트남미디어",
          "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9XUlpaaERMRm1PRlNSZ1hfV3lxVm5fN3JGRWRUWWNfR201Q1h6R3h2OE11MzlZWjdzeVBZTV9fc21PV2RyX2FzTkN1YklDcFpudjU3WTJLeDlMeXNUYTNEUWlKOUc0UjBDcFQ4bVFESDE?oc=5",
          "date": "12-08 13:24"
        }
      ],
      "original_price_lb": 271.95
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
      "price": 2777.0,
      "change": 60.0,
      "changePercent": 2.21,
      "high52w": 3322.0,
      "low52w": 2666.0,
      "high24h": 2801.0,
      "low24h": 2698.0,
      "high7d": 2952.0,
      "low7d": 2717.0,
      "high1m": 3267.0,
      "low1m": 2717.0,
      "volume": 12850,
      "sparkline": [
        2927.0,
        2952.0,
        2920.0,
        2903.0,
        2785.0,
        2717.0,
        2777.0
      ],
      "history": {
        "7D": [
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
            "price": 2777.0
          }
        ],
        "1M": [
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
            "price": 2777.0
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 2760.34
          },
          {
            "time": "11:00",
            "price": 2765.89
          },
          {
            "time": "13:00",
            "price": 2771.45
          },
          {
            "time": "23:00",
            "price": 2777.0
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
          "title": "Robusta Coffee Sinks on Robust Global Supplies - TradingView",
          "source": "TradingView",
          "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQQ0l0OWhuOVdqaVJkU1Nmb2tFalRJalFEc3lmQ3dkdGF0cnlnQm93eS1Vc0g1Y29DZlk5MTIwcU9uVUJ3TEJWZWJzdnNkSk8xRkdocGZIcEFVWWtoSHRyd2J6bDltdTNIQ2NqNnBJcFYzbGYybnNqRFVsVHlvMGpIeFlZZ0tWMUxSMDBOX25nQVpTQVFRN19sNEgtbXpaaWxURDlwdzVaLVE?oc=5",
          "date": "12-09 04:20"
        },
        {
          "title": "Robusta falls to new lows, Arabica edges higher - Comunicaffe International",
          "source": "Comunicaffe International",
          "link": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxPMktNRVNJekJTcDNkUmJBMVpwV09kSUpqb2NBemFNUy12VFJ2aVRZUzBxMU9UcmRfNmZiT3liQ1JYaEZzVTZDbVRNODNQc3pQUzlnSUpZbng4QlVYbUZGSVVaNFhzdXJhSFQ3VUMyVmlIYUdhRDBCZGpOWl9ERW5ETExTbHcxV3U2MS1EQ1BIWDlYSmpvVXRCSzBNektZbmIwTUxtSnI0ZG1IbnJ4eXpMU1hTZ1B3WDBlcnc4cWN0TlVfb2xjQTRwY25TRjZPLWpVcEhCSEZB?oc=5",
          "date": "12-09 08:59"
        },
        {
          "title": "Robusta Falls for Third Day on Vietnam, Brazil Supply Outlook - Bloomberg.com",
          "source": "Bloomberg.com",
          "link": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNUXU1Rklzd2QxNEtvdjg5NEZ6UFRRREQ1Y3lmcndVSnVva0tzNzNtYXNGSzlIYzY3YmNVa2I1bURNQWxXWkg0UmotVHFZdkM3NjJtZ3FPcWd4RzVHQWlrVmNWQ3pxa1owOW9RajFtMGU2V0c3NGFZZVp4M3h4UTZRS2xGVVoxeVNVWF9JMi1NZlV4SVdjZGFJQVJ1X1N1cTNoZ19BQnRaRTFDZDRaTUtPeg?oc=5",
          "date": "12-08 00:16"
        },
        {
          "title": "Today's robusta coffee prices (December 9th) hit a 3-year low, with the downward trend unlikely to continue; China's trade surplus is heading towards a new record. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMi3gFBVV95cUxPS251cWVxZi1PMVVvOHVwVFhXWE9uSmZ0eE1Gc0FmcjI3YnpQWUExS0pGbndvUmg5UUFhSmtVOHJ2V1NvZDRvNDh6aTJkcDZVbFhuYUhKU0VaaXltc2lTTVdWdHlnQ3Q0R3BGNDl3SEFTODRqREloeHlmWTAwQldxc3FXMUhvbHpfY3lzSm5IckI2Q3VaVlU2YTdUZ1pZLW5EVm81U2hUOHY4d3JhS3NJTGlGYzdUaHZ1X2NKckZZOXAtWGE0RVN4N1VJZ0d1TkR4RzNzNS0zQmlTdjYteXc?oc=5",
          "date": "12-09 16:03"
        }
      ],
      "newsKr": [
        {
          "title": "오늘(12월 9일) 커피 가격: 로부스타 가격이 3년 만에 최저치를 기록했고, 국내 커피 가격도 급락했습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQdm9JVEo1dEJ6TDVJaHJrRTZHeG9UanNEZDJ5eE1WX29fSXYtYjBqNWFZSzFrQk03eW9xZnRZcTZGb2FTRnlZS2Z5c1BLVVJ6UEhUVVduXzJnZk82Ukp2YVprYUFRUXlMdUwzTDYyQUtSRTdURjJtTkVHeFRtQk1aeXI0WlllS2labUk2RW5BWXdXSU13NWpFbUNmWjF3NXNYVEtBZG5QSmFqdw?oc=5",
          "date": "12-09 20:48"
        },
        {
          "title": "[농산물/커피] 베트남 풍작·브라질 증산 전망에 로부스타 커피 3일 연속 하락 - 굿모닝베트남미디어",
          "source": "굿모닝베트남미디어",
          "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9XUlpaaERMRm1PRlNSZ1hfV3lxVm5fN3JGRWRUWWNfR201Q1h6R3h2OE11MzlZWjdzeVBZTV9fc21PV2RyX2FzTkN1YklDcFpudjU3WTJLeDlMeXNUYTNEUWlKOUc0UjBDcFQ4bVFESDE?oc=5",
          "date": "12-08 13:24"
        },
        {
          "title": "오늘(12월 9일) 로부스타 커피 가격이 3년 만에 최저치를 기록했으며, 이러한 하락세는 지속될 가능성이 낮아 보입니다. 중국의 무역 흑자는 새로운 기록을 향해 가고 있습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMi3gFBVV95cUxQSHpWYTQwaV82OUxjcGVQQ0I1VjkzRmRTam93TE5XaWhfYjA2VXJnU0RmdWdRRzM0SmpqR3NMZDhaV3ItZGw2OWRGeDZNbmJDOXRxWkUxcEM4RnVVWmVoVDFINWVYblZpak16ZGtYQ3BRVmtvZHdFUDB4ek8wX3BEdnZrQ05ZeHZqbUxwY196S05LY2dSd2RwLVJjZmd4ZW9mUHNYa2MyNDlFVm1INDFNenVLcG1VUnlNVTBqUUJiUDlVMDR6ZWdtZVE2MEVkOWViVFh3SjlGVTk1VnVhdUE?oc=5",
          "date": "12-09 16:05"
        },
        {
          "title": "2026년 12월 9일 오늘 커피 가격: 중부 고원지대의 가격이 하락하고 있으며, 로부스타 가격은 계속해서 급락하고 있습니다. - Vietnam.vn",
          "source": "Vietnam.vn",
          "link": "https://news.google.com/rss/articles/CBMimwFBVV95cUxNMlJFeUg0VFB2OEZiblA0djlPUHRneTk0V1A4UlJ2SnRvby1VRXMtbmNnNW52UG1pTUpIamVUUkx5RWlla3U0LXNjNnVyXzl5RnVibzgtSkc1bGJqYTJaYjFJbm1PMTZta2FiRU1aOUtkTUdhUlNMdk5RLWhzdEU1Q1pBYkRONGVzQWJ0bUhocFg1MGtxTk9LVnFUTQ?oc=5",
          "date": "12-09 09:37"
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
          "title": "EEX butter futures steady near term, priced at €4,600 for late 2027 - Dairynews.today",
          "source": "Dairynews.today",
          "link": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPdEo2WUNBNWF2WXZGRjFTcnlrS3p3STlHMWxDall6YVc1Q0ROVkdHLVZ1cEtzZ1hQY2c3Y2tub29YclNKWDVXT1d1djNqOGYyZGxZOW1aVkh4d0w0OWpCbmk2YVFENDdqLURob2RoSlJ0clNwdjdObkxFNTUtYTB5VUtPSnBQWDc4UkJaR1VvNjVJWXdJU21WZlEyRkVGbDlfbndPVVB6VlpCRVU?oc=5",
          "date": "12-09 18:35"
        },
        {
          "title": "Irish milk collections fell 4.5% in October 2026, but butter output rose - DairyNews.today",
          "source": "DairyNews.today",
          "link": "https://news.google.com/rss/articles/CBMixAFBVV95cUxOaThmajZqZnZGMWVyTDBUbzJSZXJiWUpiZTZBYS02OEdXZ3ZwMUxRS2pDTWNrUDh3endkXzExLWhWZmRNQVdRalNBNkl0d1kyb1JnSGRQQlZxcmlyUU9iSG9lazBwOFlOU1JlejkzbTAzVno2NjRhZTN0b1VaS0lPRkZ0Z2g2YXc5eFh1YWFNdXhVZFNjYi1NTWZCNXlDX081VUNUU3BHVi1nQW1tNzFKT1g4YUJKdWJVdzlxS3dFbkxSM2Fa?oc=5",
          "date": "12-08 08:41"
        },
        {
          "title": "Domestic milk intake down 4.5% in year to October - Agriland",
          "source": "Agriland",
          "link": "https://news.google.com/rss/articles/CBMijwFBVV95cUxOdWdQbHJ0dmhNbU1oc1FHNDVQcFA3UFh6bm5WZl9aQVJENU02N2szS2ZYcEh6VkNEZHpmLUgyZEhjV0Mwd3RrWktNZzE2RmU4dVlETWpIME1SWlViRWR4LTRmbEYyalJ3QnVJZjZWYURBdUQwNXc4Q2lOVEt2N3VzQ2cweWZ2ZG1Za0dISzgtUQ?oc=5",
          "date": "12-07 20:15"
        },
        {
          "title": "Tracy Brown stands down as DairyNZ chair - BusinessDesk",
          "source": "BusinessDesk",
          "link": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPWnd0a0N5UU1pLVZNcndhWnpaWm1CdUdHSHIxTkUxQnM1aHJWRllFdmxHRnpDWkI2YzFZWlpDSC1yc0E1UGdHeEdSSi1hYzNESFRSWXJ5NXcxRG9JTURTOHd5dGwtb3VSUWJhTk9ZLVh2SXhyRTZyUV9CZkNIc2ExajQyTzcyNkF6aFM0NVdzbDZTVUptVTJnOUJfNFp0a0szZWZOa0ZIZnUyOFlQM01vNy1SZkw?oc=5",
          "date": "12-07 06:59"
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
          "title": "Global dairy prices increase on strong milk powder demand - DairyReporter.com",
          "source": "DairyReporter.com",
          "link": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxORjk0d2xZaGp0U0hsUUl6SVY5WjhoWF90Vjlpdlo0M1phQS14Ujd2ajR0b0didXpHODZhdjVZLU1aZUxjUnBaUUZRdVQzSkRKNjB1Wi0tTm9Nb19sQlgyOHNzZ1hLdDRzaFFVem9nUkhscW5Md1Z3emxoekh0OEZJOTE1eDlscDN4djFtemIzYXMwQnd5NG1jSm9WQmljT1gyanYzelk1SG1rczg?oc=5",
          "date": "12-08 17:17"
        },
        {
          "title": "dairy protein demand New Zealand | NZ Milk Price Forecasts Reach Up to $10.25/kgMS Amid Protein Boom - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOV3hBWDNVN3hoajFpYWNRZ1VQZFhIY3pYUk92dkQ2V3NJX3pSaU0tOHAtYjJJRW9VNWZTWnVZeFhtdG4tdEdSZlR2NThhbXg4MkUycWdsMkFReU5OVVRiaUdteWlqWldpQ2toT3pJeS04VUFDM204TzA5RndjUWFaRXZSemxpZldjWGd4Y3ZibFp0SnFVMGc?oc=5",
          "date": "12-09 08:22"
        },
        {
          "title": "Australian Milk Production Recovery Could Influence Global Dairy Prices in 2027 - Morning Ag Clips",
          "source": "Morning Ag Clips",
          "link": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNZGR4a2lSU1l2QlJlMndOeGZtT08zV3kxMFJKdUV3RnVMVFByUnRQalktMDhNWHROYUtxRmRwa1BfajNUeHpMZ1EzVU9DVlIwRGRtM0UyMHZ6MVVQajZ5QUdpYk9aNk9yTTk4akNGTnJIUVV0eHRtVlEtSEFFelJDX1hqT3p2V1BTcEZiZklPRzNqX3p5bzFVc2JYM0RrUWQxdk9QM3ducXRJb2NzZ3pudg?oc=5",
          "date": "12-08 12:32"
        },
        {
          "title": "Rabobank: Dairy protein demand rises as milk supply growth slows into 2027 - Dairynews.today",
          "source": "Dairynews.today",
          "link": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPRFF4V3B3MlFtaHowaFk5alV0aGQ5NDluTnVWTkZaMVJOTGY2WlpfQUVDZHdGTWhic1RNdUdadGNSVWNSbkhGNEZ1cXUtMWI1UmxIREJvQ295RVBBSkpSaHNfWkdHbnJOby1VM3k4ZkM2SXd2OEZZMWpsM0Y1SVhrVFBocTEzdlBlTDgwdG9Ka0RnTWdCMjl0ajlkb0hwX3ZvWURPajk3ODYyd3ZoV09UcFdSODdMZw?oc=5",
          "date": "12-09 19:56"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 가격 수요 증가로 4% 상승하며 회복세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1SQUQyQUdiTzN0RExRWTgwSG1PYjBfSnc4c0szTWk3SkhzUlVZeVpKdE1qNmVhbndHR0hpSDEybGRCN0tJQlVXZzdWUXZlb2Zhejc2Vm5WaEJ0TzZMWnhKZ2cwUlJfSEU5WFZLbQ?oc=5",
          "date": "09-09 16:00"
        },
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
          "title": "dairy protein demand New Zealand | NZ Milk Price Forecasts Reach Up to $10.25/kgMS Amid Protein Boom - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOV3hBWDNVN3hoajFpYWNRZ1VQZFhIY3pYUk92dkQ2V3NJX3pSaU0tOHAtYjJJRW9VNWZTWnVZeFhtdG4tdEdSZlR2NThhbXg4MkUycWdsMkFReU5OVVRiaUdteWlqWldpQ2toT3pJeS04VUFDM204TzA5RndjUWFaRXZSemxpZldjWGd4Y3ZibFp0SnFVMGc?oc=5",
          "date": "12-09 08:22"
        },
        {
          "title": "Westpac raises New Zealand milk price forecast to $10.25/kg of milk solids - Dairynews.today",
          "source": "Dairynews.today",
          "link": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPNWh4RGhRQ3VQUlBMd2dTLWxfUjZoOXZoN2UzQWJzQXo4UnZDdlJyMHNyYl9yN1padFotRXF6UWtTcmhBQ1lEQ3VMenJFVTdMOGJjMWlsZ2g2QjM3MkdzZkY4T0duNlVVTjFRaWpXMFdsLTFTQmpsOW40TmxwS21qMF9odEVuSUZ4QUhoMW84T29JTHBCQmlkYXNYdHJPTFUxU1NvYU9kTXFpRDg4SVcxX2tZak5FMzA?oc=5",
          "date": "12-09 09:06"
        },
        {
          "title": "Philippines increase dairy imports despite growth in domestic production - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMirAFBVV95cUxORDdLU0JTM3BSLTVEa19TTExudDZ6ZlNsT2liR2trc1hvSlVGRjQ4UFdURzdiVWhWNzE5Z0xnaHJzOVlrNVI1R2tqcXBGMW9SQzV4YldMUXhLQ1h0S05oWFVyU1RvZUJmUGp5Nmo4TTNwUkJlc0diWGRudnBMVGI3YlZqYmRXc1RMVmFVUzZMMzB0amhtRVZ2LWRsMFpNLUdwdVZyZjVudUJ4aEVN?oc=5",
          "date": "12-08 19:19"
        },
        {
          "title": "Milk Standardizers Market in Spain: Size, Trends and Forecast to 2035 - IndexBox",
          "source": "IndexBox",
          "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQTzFfWTdRMWo2YnVFbzgwcEV3eTFud3NsdWVvU3JZa1N3RHJLaVZrN2VqQlZGVGh3Z08wQmZxZEp3MkoxM0FRV19JLVZMSHlfYWFGanhxVmw3QWdMU0ZWS1JIc0E3ZEtXOTBwNnBFblNfazBtSnhTT1RMSG54RHV0U3lvbF81UHdhdWliWkkzZmNucGlISHFKWEt6RFZIVHhpWDRwWDBhejY?oc=5",
          "date": "12-08 11:42"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 가격 수요 증가로 4% 상승하며 회복세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1SQUQyQUdiTzN0RExRWTgwSG1PYjBfSnc4c0szTWk3SkhzUlVZeVpKdE1qNmVhbndHR0hpSDEybGRCN0tJQlVXZzdWUXZlb2Zhejc2Vm5WaEJ0TzZMWnhKZ2cwUlJfSEU5WFZLbQ?oc=5",
          "date": "09-09 16:00"
        },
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
          "title": "Rabobank: Protein-rich dairy demand surges as global milk supply growth slows - DairyReporter.com",
          "source": "DairyReporter.com",
          "link": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxPczNONzRUODNVM1psVFUyQzdRclItTk9DVzZKd3g5OXo4UFVSYXc0UU9BVUVWRHZvRHJMcndqUzF4RzlZVG9FZW5hRl9oSF9GQkNFaDYwSDdQM3VMUmZDRGRreHNSeGx0bmdaNXR2Z1Y0Ql9ZbzRCcDB6R3dJMWo0OXhOZ2ZvZEd1Sm5zakNLTmo5NHM4V29zRzJybS0wLUV3MUpxVkg5Yjd6OUJhRllVLUg3V2FsNFFu?oc=5",
          "date": "12-09 19:41"
        },
        {
          "title": "EEX butter futures steady near term, priced at €4,600 for late 2027 - Dairynews.today",
          "source": "Dairynews.today",
          "link": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPdEo2WUNBNWF2WXZGRjFTcnlrS3p3STlHMWxDall6YVc1Q0ROVkdHLVZ1cEtzZ1hQY2c3Y2tub29YclNKWDVXT1d1djNqOGYyZGxZOW1aVkh4d0w0OWpCbmk2YVFENDdqLURob2RoSlJ0clNwdjdObkxFNTUtYTB5VUtPSnBQWDc4UkJaR1VvNjVJWXdJU21WZlEyRkVGbDlfbndPVVB6VlpCRVU?oc=5",
          "date": "12-09 18:35"
        },
        {
          "title": "Butter Prices Firm in Poland, 9 Dec 2026: EUR 4.05/kg FCA - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOMjlRNjJlVVI2WllCQlRTbVd4NVJHTWJFa0pyYjIxdFkwOVdIOWhjRVh6VTdlV2htUWg5N1V6d0tTcEpucXFHR3NaYXhjLWMwMGRvNk5JU2RrN2NFT2pBYlAtcXJaU0laYkQwbC1NcWxXZkFpOTNHSGExT2ZNSnUwdElsN095TDY3X2h6M0o2ZW4?oc=5",
          "date": "12-09 19:35"
        },
        {
          "title": "dairy protein demand New Zealand | NZ Milk Price Forecasts Reach Up to $10.25/kgMS Amid Protein Boom - https://en.edairynews.com/",
          "source": "https://en.edairynews.com/",
          "link": "https://news.google.com/rss/articles/CBMilgFBVV95cUxOV3hBWDNVN3hoajFpYWNRZ1VQZFhIY3pYUk92dkQ2V3NJX3pSaU0tOHAtYjJJRW9VNWZTWnVZeFhtdG4tdEdSZlR2NThhbXg4MkUycWdsMkFReU5OVVRiaUdteWlqWldpQ2toT3pJeS04VUFDM204TzA5RndjUWFaRXZSemxpZldjWGd4Y3ZibFp0SnFVMGc?oc=5",
          "date": "12-09 08:22"
        }
      ],
      "newsKr": [
        {
          "title": "GDT 가격 수요 증가로 4% 상승하며 회복세 - 푸드아이콘",
          "source": "푸드아이콘",
          "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1SQUQyQUdiTzN0RExRWTgwSG1PYjBfSnc4c0szTWk3SkhzUlVZeVpKdE1qNmVhbndHR0hpSDEybGRCN0tJQlVXZzdWUXZlb2Zhejc2Vm5WaEJ0TzZMWnhKZ2cwUlJfSEU5WFZLbQ?oc=5",
          "date": "09-09 16:00"
        },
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
      "price": 1014.5,
      "change": -10.25,
      "changePercent": -1.0,
      "high52w": 1244.25,
      "low52w": 820.0,
      "high24h": 820.0,
      "low24h": 820.0,
      "high7d": 1066.75,
      "low7d": 1014.5,
      "high1m": 1105.0,
      "low1m": 1014.5,
      "volume": 10,
      "sparkline": [
        1066.75,
        1038.75,
        1063.75,
        1044.75,
        1040.0,
        1024.75,
        1014.5
      ],
      "history": {
        "7D": [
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
          }
        ],
        "1M": [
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
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1008.41
          },
          {
            "time": "11:00",
            "price": 1010.44
          },
          {
            "time": "13:00",
            "price": 1012.47
          },
          {
            "time": "23:00",
            "price": 1014.5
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
            "price": 1014.5
          }
        ]
      },
      "newsEn": [
        {
          "title": "Palm Oil Prices Fall in Malaysia, 9 Dec 2026 - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMingFBVV95cUxOSHpweW9PMkUxYWc1N3lkRlZKaTNlbzI3ZzdKLVktamNsbDllcl8xNXp3VXhMdi1EOGc3aG14WkV5WXlYdGRYeEpFQUNLX3FuMi14YXZ1YXN0MWo1TUtNcEROcDdlUmdKQmQwbFdxOWthQ0VOVkRQUGIzZzZtdmxSekJMMUUyVXNCSy0tNDZuVUF4M0NQSEhYeWUtUDdodw?oc=5",
          "date": "12-09 16:58"
        },
        {
          "title": "Palm Oil Prices Ease in Malaysia, 9 Dec 2026 - CMB News",
          "source": "CMB News",
          "link": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOU25RRGNHbkZLVzVHSUZ2bk14YTMtamxkUGRZNXFJV0NMbkFDS0VlMXdla09SRC1kNGhSUklkZFdCb0puMDdfa1FPV3UyQ1AzUmZVVVJmWGtOWWpJWUtRbkxhV21oQzctNy0zWFRlSmRkMjdqbXBRT0YxQ284WnF1Q0pRWjdRbEx0YW41bEJHeFNWTlJYbmlMaXFRS3pZRTVPSjZGVHg3cDJTUQ?oc=5",
          "date": "12-09 14:43"
        },
        {
          "title": "Malaysia’s crude palm oil production could reach an all-time high - УкрАгроКонсалт",
          "source": "УкрАгроКонсалт",
          "link": "https://news.google.com/rss/articles/CBMiogFBVV95cUxQVmRvZTJpd1FaVEZHdmFVU2VubG1pdXhsVUs2ZmhGcm9Ec1V2MWt1V3dFUmh5WkNPaUxEaHRlSnlGanRKSTJoRzBsbl9OaHpvcjJfdDh1Xzk5ZjVIdzlwMUoyOTFuSnJyenRlMURZRVpZcUhkYjQ2QkI3UEx0Z2xHOEhQcWc0dkNVMG5WMk5zVC1KUUlsMTU2Q09FU1o5emQydUE?oc=5",
          "date": "12-09 14:50"
        },
        {
          "title": "Palm ends higher on bargain buying, snapping four-session losing run - Business Recorder",
          "source": "Business Recorder",
          "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE90T2tVZmdySTFienlySE93dkNqYkQ0VkZnaEZWc1VRM21zMzVlR3dJUFJRLW9ObWVCNHZFbUZpY3Y3MFlUQkZ0MVRMeDJGUmZNbm9qRXZn0gFWQVVfeXFMT3RPa1VmZ3JJMWJ6eXJIT3d2Q2piRDRWRmdoRlZzVVEzbXMzNWVHd0lQUlEtb05tZUI0dkVtRmljdjcwWVRCRnQxVEx4MkZSZk1ub2pFdmc?oc=5",
          "date": "12-09 19:39"
        }
      ],
      "newsKr": [
        {
          "title": "11월 세계식량가격지수 설탕·곡물·유지류·육류 ↓ 유제품 ↑ - 식품음료신문",
          "source": "식품음료신문",
          "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9CMDZFZGdTbkpXVDlFODFQb01aOUtSb2RJVThyUmNNX081d3FCMlhQMWtNV2tTcmozZ29EOXJKeWR0czJnZ1MzMElDMnFzRjZHUm5iOUZ3ZUdaV05iZGZsbEkzVFN2SXZrZXZEV2dkVQ?oc=5",
          "date": "12-07 10:03"
        },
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
            "date": "12-03",
            "price": 1930.0
          },
          {
            "date": "12-04",
            "price": 1931.93
          },
          {
            "date": "12-05",
            "price": 1933.86
          },
          {
            "date": "12-06",
            "price": 1935.79
          },
          {
            "date": "12-07",
            "price": 1937.72
          },
          {
            "date": "12-08",
            "price": 1939.65
          },
          {
            "date": "12-09",
            "price": 1941.58
          }
        ],
        "1M": [
          {
            "date": "11-10",
            "price": 1930.0
          },
          {
            "date": "11-11",
            "price": 1930.96
          },
          {
            "date": "11-12",
            "price": 1931.93
          },
          {
            "date": "11-13",
            "price": 1932.9
          },
          {
            "date": "11-14",
            "price": 1933.86
          },
          {
            "date": "11-15",
            "price": 1934.82
          },
          {
            "date": "11-16",
            "price": 1935.79
          },
          {
            "date": "11-17",
            "price": 1936.76
          },
          {
            "date": "11-18",
            "price": 1937.72
          },
          {
            "date": "11-19",
            "price": 1938.68
          },
          {
            "date": "11-20",
            "price": 1939.65
          },
          {
            "date": "11-21",
            "price": 1940.62
          },
          {
            "date": "11-22",
            "price": 1941.58
          },
          {
            "date": "11-23",
            "price": 1942.54
          },
          {
            "date": "11-24",
            "price": 1943.51
          },
          {
            "date": "11-25",
            "price": 1944.48
          },
          {
            "date": "11-26",
            "price": 1945.44
          },
          {
            "date": "11-27",
            "price": 1946.4
          },
          {
            "date": "11-28",
            "price": 1947.37
          },
          {
            "date": "11-29",
            "price": 1948.34
          },
          {
            "date": "11-30",
            "price": 1949.3
          },
          {
            "date": "12-01",
            "price": 1950.26
          },
          {
            "date": "12-02",
            "price": 1951.23
          },
          {
            "date": "12-03",
            "price": 1952.2
          },
          {
            "date": "12-04",
            "price": 1953.16
          },
          {
            "date": "12-05",
            "price": 1954.12
          },
          {
            "date": "12-06",
            "price": 1955.09
          },
          {
            "date": "12-07",
            "price": 1956.06
          },
          {
            "date": "12-08",
            "price": 1957.02
          },
          {
            "date": "12-09",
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
            "time": "23:00",
            "price": 1930.0
          }
        ]
      },
      "newsEn": [
        {
          "title": "RBD Coconut Oil Suppliers, Export Data & Price Trends | Global Market Overview 2026 - Tridge",
          "source": "Tridge",
          "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE0tYXlXRkpKN2UwdUEyVjNqcF9qZUtQSHJhc2hhcXpBY1Zmbms2bEM1LWdmTUREYjRHLWdZc19WN3hVRmNQWXVLMGx4NGIyVFQ1VHNPclRUZHdIenVILXlKZzQweC0?oc=5",
          "date": "12-05 17:00"
        },
        {
          "title": "Crude Coconut Oil Suppliers, Export Data & Price Trends | Global Market Overview 2026 - Tridge",
          "source": "Tridge",
          "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE0yR0VaY0VsYkV6YUd2S05TTUFZcGZGYnJHRVBpN3gwMmJmOVIwd01IN1BmTjR2QUZFd0JVZEYyZElXMEVOUVpXbHZETVZKX2Q5Q3BJbkE1NlpEMHdOaTlGdzBjZnhUZHM?oc=5",
          "date": "12-05 17:00"
        },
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
      "price": 1319.68,
      "change": 7.97,
      "changePercent": 0.61,
      "high52w": 1587.7,
      "low52w": 1308.56,
      "high24h": 1325.48,
      "low24h": 1316.98,
      "high7d": 1327.48,
      "low7d": 1311.71,
      "high1m": 1362.7,
      "low1m": 1311.71,
      "volume": 0,
      "sparkline": [
        1323.98,
        1327.48,
        1325.58,
        1316.39,
        1315.91,
        1311.71,
        1319.68
      ],
      "history": {
        "7D": [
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
            "price": 1319.68
          }
        ],
        "1M": [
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
            "price": 1319.68
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1311.76
          },
          {
            "time": "11:00",
            "price": 1314.4
          },
          {
            "time": "13:00",
            "price": 1317.04
          },
          {
            "time": "23:00",
            "price": 1319.68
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
            "price": 1311.71
          },
          {
            "date": "2026-12",
            "price": 1319.68
          }
        ]
      },
      "newsEn": [
        {
          "title": "South Korean won remains undervalued despite rally to a two-year high, S&P economist says By Reuters - Investing.com",
          "source": "Investing.com",
          "link": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxQMGNNcFYxMWpiQnBoZVJ3UUdGNThUS0dHRW85M1N0NHJ3T2VpNHZuamVndVQzZFhpV2k1RG9XY2tsOGxBVE5WcGN1eFJQYTd4QzRveGU0amh5enNmWVY5aGs4TFZFZmRjZmJNYlpfYlRMMWI3Q05EQmJwbUVmVVYxM2tQV0FzSTJkOEhjcDY3WThfTEk5NXIzMW1KUWVRUWo3UTlwbjZEa204MGZjUkZjQzdaS0dPS05iVzdwMVUwR0xZM09WSVFqcjRvbFdlQVQ4aFZPSA?oc=5",
          "date": "12-09 09:05"
        },
        {
          "title": "World stocks are mixed after a rebound on Wall St ahead of the Fed’s rate decision - News-Times",
          "source": "News-Times",
          "link": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPb0tGZ1hLTy1YZkRUaDMyUm55NG03T0lSQjFnaHlRV3VRc2g0a05HVlRkUWlXM2hIMHZlWGlJbDduamJDRzRZczlhN3ZKdTRhYzB4cUdFMTlON3JDY0ctRjhsdG1TaXdLbWwzV1VDbDV5bmxuYlBHTF8yVDhRMThtRXFzU05xUlNIREVOSlNxclVqcGYxd3dIdmctTExLMC1CT3BRLVhHdkVWbE0?oc=5",
          "date": "12-09 19:19"
        },
        {
          "title": "Technology stocks rebound, pushing the S&P 500, Dow and Nasdaq higher - KSN.com",
          "source": "KSN.com",
          "link": "https://news.google.com/rss/articles/CBMisgFBVV95cUxQWmtQcFJjNEN5MEx0b05STHk3QUlfRHM3WmpPWEJPQ21mWWxZYktLZUtTMy1YSzZzMGpDRU1ZYnZ4eTNMYXQ4RUFkbHZDTV83aHgzQUp5bzZkbzdsZVZmSndSWnFBTEVwY0tYN0ljaDA1cHdqdUNUbTJYbHR6WTNNLVhzYVhrUmVheGZsV2dvVVNFVEh2R3dLNzVtSEc0UmplWGllZm85NTBUYklPWjlCek9R0gG3AUFVX3lxTE5Vb2JYOTFBUDQ1cVY5N3RPUjVNMmw3ZE0xVWFfMEFwZ3ZKMlRYaEladEJZYmlYaGIwYTktSDdTX01fOVE1ajVveFBaZGtqZ2kwQ3M5dm55bU1Yd3Z3dTk0RHBpS0tTR2lINkIySTcxUUE0WmZtNWxQcXlac04yNnFQS0d6cW5vcm5KLVRwaktpUE04X0ZRSmtLQ2IzbFprVGdWTV9CWHMwSVR0TTBUMl9STHEtNzVESQ?oc=5",
          "date": "12-09 06:59"
        },
        {
          "title": "Won-Dollar Exchange Rate Hits Lowest Level in Two Years and Two Months - 조선일보",
          "source": "조선일보",
          "link": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPUGlZNlAyaDh2Qk55Zjl6dms3MWRwZ3VaajFyUnNpQnEwSk1reHJCdmxqWV8xUGdqTVdfUEhnaWZsMmJGSGtEYUxSQk1tRlJBZzRfR3VheEYtOGRSd081VVJpUTVJMlNrNENQOUNXWUI5b2Z5WW9CeTkzdVZnUGR1MURhOGpSeHlQV2hHbml3?oc=5",
          "date": "12-07 18:15"
        }
      ],
      "newsKr": [
        {
          "title": "[환율 전망] 연준 (Fed)의 시간, FOMC 경계에 혼조 예상 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5rdHlabUJKbS1ONnh0WUs0WnNoeHZOMmJCT282aHhPdG1TVEpXYk1oM3pLa0NRMzhOZVliNHR1RVVxWnF3cDc3VUtkal9CRDdqSWkwZThXVGx1MTF3V2lxeA?oc=5",
          "date": "12-09 08:10"
        },
        {
          "title": "미국 주식 ETF, 내년 수익률 변수 '환율' - 비즈월드",
          "source": "비즈월드",
          "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE40OU1oakNOOElVbkk5ZEhBYkh2Qy0wdkliQmpvdkQ1clNydG5zYVhJRXFMR0Vqck55ckZhZW50MmdmY3NJem1iWWlTZjFTbTJTenJrdXpWeE5VQzJKeGFzYzh1Z3c1dU5YMHc?oc=5",
          "date": "12-09 20:46"
        },
        {
          "title": "연준의 입 바라보는 외환시장⋯\"1320원 지지 여부 확인\" [환율전망] - 이투데이",
          "source": "이투데이",
          "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1TYXlNWW5Xd19NcEpsRk5KX3dlSzh3YXBFREJUbHczMkhSWnFLRk1BMUszUlJ2anI5cGl4azJ5cEZkaVlBT1BLbGRpZXNIdl9PVTFBZg?oc=5",
          "date": "12-09 08:26"
        },
        {
          "title": "관성이 작용하는 외환시장 ... 원·달러 1200원대, 원·엔 700원대 진입할까 - 매일경제",
          "source": "매일경제",
          "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE83S3R1cHdteGdoQzE1eFQ2TUlEOHVBZ01VWUlZNTFsSklqcEVsZ3d0dk1JZ0Z1czJCSHktbnc0R3A2a2ttOU5BbHk1MFFFZ19tdml2SQ?oc=5",
          "date": "12-09 12:30"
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
      "price": 1435.9,
      "change": 10.67,
      "changePercent": 0.75,
      "high52w": 1807.42,
      "low52w": 1414.21,
      "high24h": 1438.7,
      "low24h": 1430.2,
      "high7d": 1441.52,
      "low7d": 1424.56,
      "high1m": 1518.11,
      "low1m": 1414.21,
      "volume": 0,
      "sparkline": [
        1441.52,
        1439.88,
        1436.61,
        1425.79,
        1424.56,
        1425.23,
        1435.9
      ],
      "history": {
        "7D": [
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
            "price": 1435.9
          }
        ],
        "1M": [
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
            "price": 1435.9
          }
        ],
        "1D": [
          {
            "time": "09:00",
            "price": 1427.28
          },
          {
            "time": "11:00",
            "price": 1430.16
          },
          {
            "time": "13:00",
            "price": 1433.03
          },
          {
            "time": "23:00",
            "price": 1435.9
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
            "price": 1425.23
          },
          {
            "date": "2026-12",
            "price": 1435.9
          }
        ]
      },
      "newsEn": [
        {
          "title": "Iran's CBI releases official foreign exchange rates for December 9 - Trend News Agency",
          "source": "Trend News Agency",
          "link": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE9lM3BOcllhRk1TeGduNTk3ZkFQZXRHTHEzWjFrMms5eTl4VzlBSHV0TjBwcUxGc19yRjlKcFRSd0VFY1ZPREkzcTBwUFUtb00?oc=5",
          "date": "12-09 15:20"
        },
        {
          "title": "CBA currency exchange rates (09.12.2026) - Report.az",
          "source": "Report.az",
          "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1IQXVTcy1yRDVjb2xNUWhnaHU2OGVQcXZjMVlYdkZvLVBLUVhzLXkybWRGTE1TZXpKSkQ0dVBMSERhcl9TVWF6OGdOQ3N2YTBsb3I0NHhoRjh6S0xsRFNrUjE4RnRsdFA0aWVDWk9rNWE2cjMtTGc?oc=5",
          "date": "12-09 14:14"
        },
        {
          "title": "Nepal Rastra Bank Sets Foreign Exchange Rates - Ratopati",
          "source": "Ratopati",
          "link": "https://news.google.com/rss/articles/CBMijwFBVV95cUxQMlQwX0g3TjZkYzBXTi1mbVA1a2xKeXVyNUlQY1cxOGtlMExaMTM5YmFYN3R0YnYwV0NvY0F3LWRBcWdIRU1IdVlOcjlLOGFpcWZoT1dTX0ttaUo3TVY2S3RfM0NKUmdudFdrV0lrZDRpbjc3cV9HN1MwV0tTM2gyMHdVRFhQTlJEamlpUXZrOA?oc=5",
          "date": "12-09 09:37"
        },
        {
          "title": "Iran releases currency exchange rates for December 8 - Trend News Agency",
          "source": "Trend News Agency",
          "link": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE40OWhfSTlTOTRWWXBYN0JGSHBfa0RPb3FWdFNJWG05NHdoeE4tNU5oSUtDV0ZNV19EZzdiUms2OEswSGxIZEFHUzRueWgtRm8?oc=5",
          "date": "12-08 15:07"
        }
      ],
      "newsKr": [
        {
          "title": "[환율 전망] 약달러에도 반등할 이유 - KB Think",
          "source": "KB Think",
          "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1teG5LT0JQTEVTb0dSREU4MXFiU0VFYnRKOHI2RVBUZmhvMXRtVG83QmlwaDl6MmRYV2R4bExkbS0yLUd4NTJFSEFVaDdoS1ktNG1GN3pFRVEySm94YTBLNw?oc=5",
          "date": "12-07 08:04"
        },
        {
          "title": "원달러 환율 연저점 경신 1314.4원…WTI 1.88%↓ - 중기이코노미",
          "source": "중기이코노미",
          "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8zWW5mU1RBTlQyNkpnajRtUEJTLUMzdVN2ejZUMWpiUVJEUzJrNmZJRjJvSGdxeGpYV0NuT29TUENKalhYOVdDSjlwNkw0Q0FOTVA0cVk2SXVpLTdoTmRpeFM5eERCOTZ3TVE?oc=5",
          "date": "12-08 10:20"
        },
        {
          "title": "USD/CAD 환율 전망: 연준·캐나다중앙은행 금리 결정 앞두고 횡보세 지속 - www.tmgm.com",
          "source": "www.tmgm.com",
          "link": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxNWWhRRlUzQ00tMjBlM1ltNXBzX2dtal9MNW9leUZJUm9JeWt6ZlRyUnZVRzUtUzlkUUt0eHZfQmNLNzFpeHh2TUV0UC1jWEd0aG1KUWFkZFF0cUphRlNTY0JBQlR1UDRJRG5Qa0NGVjR1RnU3d1BuQ1AtRnl4REJFSkJ3OUtaM3FfSThWRVhwUGdHSnVQRlFXOElRXzdBbGNFak83NC04Z29NSzRYR3pBcS1ScGQ5dllmb0tNWXZFRnRjLTRqd2I1N3NMSHhpeERmVlNfTjN0NUlTZw?oc=5",
          "date": "12-09 01:23"
        },
        {
          "title": "2026년, 2027~2028년 및 향후 EURUSD 예측 및 전망 - LiteFinance",
          "source": "LiteFinance",
          "link": "https://news.google.com/rss/articles/CBMikgFBVV95cUxORi11ZUotZm1OV0JYQ0FDYjJyUGJuUGdNdEtub0FDZm44YVJ4b01CN2UyTTctUl92aUp5b2t0eDlheGFQVWR0SzRKZVFxWWtwQUNWa1VIcUZpVThxLWEyNS1LMGhwaTlqOUI3cWtlRzVIQVoydVc0TGpmaGdSZzBuNkRQd1JQeFhxSHg5cXZUNTQ4Zw?oc=5",
          "date": "12-08 09:19"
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
