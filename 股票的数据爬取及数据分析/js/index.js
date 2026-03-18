// 柱状图1模块
(function() {
  // 实例化对象
  var myChart = echarts.init(document.querySelector(".line .chart"));
  // 指定配置和数据
  var option = {
    color: ["#2f89cf"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    grid: {
      left: "0%",
      top: "15px",
      right: "1%",
      bottom: "0%",
      containLabel: true
    },

    color: ['#ff3399', '#acd6ff', '#ffdc35', '#f75000', '#642100'],
    // legend: {
    //   x: 'center',
    //   y: 'top',
      
    //   textStyle: {
    //     color: "#FFFFFF",
    //     fontSize: 5
    //   }

    // },
    dataset: {
      //维度顺序
      dimensions: ['日期', '主力净流入', '小单净流入', '中单净流入', '大单净流入', '超大单净流入'],
      source: [
        {
          "日期": '2023/2/20',
          "主力净流入": 11634475,
          "小单净流入": -10795947,
          "中单净流入": -838528,
          "大单净流入": 8731580,
          "超大单净流入": 2902895
        },
        {
          "日期": '2023/2/21',
          "主力净流入": 3257169,
          "小单净流入": -6683529,
          "中单净流入": 3426361,
          "大单净流入": 6280029,
          "超大单净流入": -3022860
        },
        {
          "日期": '2023/2/22',
          "主力净流入": -12181077,
          "小单净流入": 9342062,
          "中单净流入": 2839015,
          "大单净流入": -11051833,
          "超大单净流入": -1129244
        },
        {
          "日期": '2023/2/23',
          "主力净流入": -10624709,
          "小单净流入": 11096481,
          "中单净流入": -471772,
          "大单净流入": -9317665,
          "超大单净流入": -1307044
        },
        {
          "日期": '2023/2/24',
          "主力净流入": -9767627,
          "小单净流入": 7615919,
          "中单净流入": 2151709,
          "大单净流入": -3250440,
          "超大单净流入": -6517187
        },
        {
          "日期": '2023/2/27',
          "主力净流入": -9213114,
          "小单净流入": 9107685,
          "中单净流入": 105429,
          "大单净流入": -6313775,
          "超大单净流入": -2899339
        },
        {
          "日期": '2023/2/228',
          "主力净流入": -8432385,
          "小单净流入": 10919136,
          "中单净流入": -2486751,
          "大单净流入": -1561576,
          "超大单净流入": -6870809
        },
        {
          "日期": '2023/3/1',
          "主力净流入": -9306419,
          "小单净流入": 11870685,
          "中单净流入": -2564266,
          "大单净流入": -4898376,
          "超大单净流入": -4408043
        },
        {
          "日期": '2023/3/2',
          "主力净流入": -21904010,
          "小单净流入": 22287999,
          "中单净流入": -383989,
          "大单净流入": -12806185,
          "超大单净流入": -9097825
        },
        {
          "日期": '2023/3/3',
          "主力净流入": -14112177,
          "小单净流入": 19396350,
          "中单净流入": -5284172,
          "大单净流入": -5174535,
          "超大单净流入": -8937642
        },
        {
          "日期": '2023/3/6',
          "主力净流入": -3638553,
          "小单净流入": -3839321,
          "中单净流入": 7477874,
          "大单净流入": -1817793,
          "超大单净流入": -1820760
        },
        {
          "日期": '2023/3/7',
          "主力净流入": -12515728,
          "小单净流入": 6857977,
          "中单净流入": 5657753,
          "大单净流入": 710564,
          "超大单净流入": -13226292
        },
        {
          "日期": '2023/3/8',
          "主力净流入": -9392515,
          "小单净流入": 5672885,
          "中单净流入": 3719631,
          "大单净流入": 8401,
          "超大单净流入": -9400916
        },
        {
          "日期": '2023/3/9',
          "主力净流入": -4608633,
          "小单净流入": -1535784,
          "中单净流入": 6144418,
          "大单净流入": -84970,
          "超大单净流入": -4523663
        },
        {
          "日期": '2023/3/10',
          "主力净流入": 2569025,
          "小单净流入": -11820537,
          "中单净流入": 9251512,
          "大单净流入": -2616461,
          "超大单净流入": 5185486
        },
        {
          "日期": '2023/3/13',
          "主力净流入": -603247,
          "小单净流入": -7409011,
          "中单净流入": 8012259,
          "大单净流入": 2338072,
          "超大单净流入": -2941319
        },
        {
          "日期": '2023/3/14',
          "主力净流入": -16826965,
          "小单净流入": 15833206,
          "中单净流入": 993759,
          "大单净流入": -7257721,
          "超大单净流入": -9569244
        },
        {
          "日期": '2023/3/15',
          "主力净流入": 2214783,
          "小单净流入": 2502598,
          "中单净流入": -4717380,
          "大单净流入": -3573051,
          "超大单净流入": 5787834
        },
        {
          "日期": '2023/3/16',
          "主力净流入": -7051914,
          "小单净流入": 4311600,
          "中单净流入": 2740314,
          "大单净流入": -85964,
          "超大单净流入": -6965950
        },
        {
          "日期": '2023/3/17',
          "主力净流入": -5824905,
          "小单净流入": 3917853,
          "中单净流入": 1907052,
          "大单净流入": 667417,
          "超大单净流入": -6492322
        },
        {
          "日期": '2023/3/20',
          "主力净流入": -7619490,
          "小单净流入": 11459002,
          "中单净流入": -3839512,
          "大单净流入": -3982700,
          "超大单净流入": -3636790
        },
        {
          "日期": '2023/3/21',
          "主力净流入": 7019026,
          "小单净流入": -10912415,
          "中单净流入": 3893388,
          "大单净流入": -1839716,
          "超大单净流入": 8858742
        },
        {
          "日期": '2023/3/22',
          "主力净流入": -6341166,
          "小单净流入": 201341,
          "中单净流入": 6139826,
          "大单净流入": 5941547,
          "超大单净流入": -12282713
        },
        {
          "日期": '2023/3/23',
          "主力净流入": 6215753,
          "小单净流入": -4107731,
          "中单净流入": -2108020,
          "大单净流入": -4748678,
          "超大单净流入": 10964431
        },
        {
          "日期": '2023/3/24',
          "主力净流入": 12792553,
          "小单净流入": -21670379,
          "中单净流入": 8877826,
          "大单净流入": 9418565,
          "超大单净流入": 3373988
        },
        {
          "日期": '2023/3/27',
          "主力净流入": 74923527,
          "小单净流入": -62736003,
          "中单净流入": -12187523,
          "大单净流入": 2496910,
          "超大单净流入": 72426617
        },
        {
          "日期": '2023/3/28',
          "主力净流入": -12580451,
          "小单净流入": -2897852,
          "中单净流入": 15478304,
          "大单净流入": -9716497,
          "超大单净流入": -2863954
        },
        {
          "日期": '2023/3/29',
          "主力净流入": 42163527,
          "小单净流入": -9174731,
          "中单净流入": -32988795,
          "大单净流入": -10579223,
          "超大单净流入": 52742750
        },
        {
          "日期": '2023/3/30',
          "主力净流入": -8331163,
          "小单净流入": 18606911,
          "中单净流入": -10275747,
          "大单净流入": 3182845,
          "超大单净流入": -11514008
        },
        {
          "日期": '2023/3/31',
          "主力净流入": 10823873,
          "小单净流入": -2032505,
          "中单净流入": -8791369,
          "大单净流入": -2673947,
          "超大单净流入": 13497820
        },
        {
          "日期": '2023/4/3',
          "主力净流入": -35955452,
          "小单净流入": 33447023,
          "中单净流入": 2508429,
          "大单净流入": -11275364,
          "超大单净流入": -24680088
        },
        {
          "日期": '2023/4/4',
          "主力净流入": -35350824,
          "小单净流入": 30937748,
          "中单净流入": 4413078,
          "大单净流入": -4689264,
          "超大单净流入": -30661560
        },
        {
          "日期": '2023/4/6',
          "主力净流入": 29591095,
          "小单净流入": -17842922,
          "中单净流入": -11748173,
          "大单净流入": 12264906,
          "超大单净流入": 17326189
        },
        {
          "日期": '2023/4/7',
          "主力净流入": 15962955,
          "小单净流入": -18934428,
          "中单净流入": 2971473,
          "大单净流入": 33395744,
          "超大单净流入": -17432789
        },
        {
          "日期": '2023/4/10',
          "主力净流入": -25716979,
          "小单净流入": 20646273,
          "中单净流入": 5070707,
          "大单净流入": -14881479,
          "超大单净流入": -10835500
        },
        {
          "日期": '2023/4/11',
          "主力净流入": -35486072,
          "小单净流入": 26402815,
          "中单净流入": 9083258,
          "大单净流入": 824284,
          "超大单净流入": -36310356
        },
        {
          "日期": '2023/4/12',
          "主力净流入": 19176884,
          "小单净流入": -16143313,
          "中单净流入": -3033572,
          "大单净流入": 15084327,
          "超大单净流入": 4092557
        },
        {
          "日期": '2023/4/13',
          "主力净流入": -26223340,
          "小单净流入": 14535408,
          "中单净流入": 11687933,
          "大单净流入": -3764993,
          "超大单净流入": -22458347
        },
        {
          "日期": '2023/4/14',
          "主力净流入": -14617356,
          "小单净流入": 17714655,
          "中单净流入": -3097299,
          "大单净流入": -6377187,
          "超大单净流入": -8240169
        },
        {
          "日期": '2023/4/17',
          "主力净流入": 2603782,
          "小单净流入": -5043379,
          "中单净流入": 2439596,
          "大单净流入": 11342760,
          "超大单净流入": -8738978
        },
        {
          "日期": '2023/4/18',
          "主力净流入": -17766291,
          "小单净流入": 18078245,
          "中单净流入": -311954,
          "大单净流入": -8178884,
          "超大单净流入": -9587407
        },
        {
          "日期": '2023/4/19',
          "主力净流入": -55483518,
          "小单净流入": 47771131,
          "中单净流入": 7712387,
          "大单净流入": -21226049,
          "超大单净流入": -34257469
        },
        {
          "日期": '2023/4/20',
          "主力净流入": -47914449,
          "小单净流入": 41898098,
          "中单净流入": 6016352,
          "大单净流入": -19017110,
          "超大单净流入": -28897339
        },
        {
          "日期": '2023/4/21',
          "主力净流入": -19765997,
          "小单净流入": 20915498,
          "中单净流入": -1149500,
          "大单净流入": -12523972,
          "超大单净流入": -7242025
        },
        {
          "日期": '2023/4/24',
          "主力净流入": 7174665,
          "小单净流入": -5286017,
          "中单净流入": -1888647,
          "大单净流入": 3612260,
          "超大单净流入": 3562405
        },
        {
          "日期": '2023/4/25',
          "主力净流入": -16534898,
          "小单净流入": 11729965,
          "中单净流入": 4804933,
          "大单净流入": -6047485,
          "超大单净流入": -10487413
        },
        {
          "日期": '2023/4/26',
          "主力净流入": -1677146,
          "小单净流入": 810687,
          "中单净流入": 866460,
          "大单净流入": -416831,
          "超大单净流入": -1260315
        },
        {
          "日期": '2023/4/27',
          "主力净流入": 23996005,
          "小单净流入": -21614705,
          "中单净流入": -2381300,
          "大单净流入": -1237621,
          "超大单净流入": 25233626
        },
        {
          "日期": '2023/4/28',
          "主力净流入": -19865751,
          "小单净流入": 1668179,
          "中单净流入": 18197571,
          "大单净流入": 6710097,
          "超大单净流入": -26575848
        },
        {
          "日期": '2023/5/4',
          "主力净流入": -20753393,
          "小单净流入": 16366652,
          "中单净流入": 4386742,
          "大单净流入": -11318872,
          "超大单净流入": -9434521
        },
        {
          "日期": '2023/5/5',
          "主力净流入": -26331778,
          "小单净流入": 16014124,
          "中单净流入": 10317655,
          "大单净流入": 1895880,
          "超大单净流入": -28227658
        },
        {
          "日期": '2023/5/8',
          "主力净流入": -4708372,
          "小单净流入": -162509,
          "中单净流入": 4870881,
          "大单净流入": -494576,
          "超大单净流入": -4213796
        },
        {
          "日期": '2023/5/9',
          "主力净流入": -4641586,
          "小单净流入": -6194534,
          "中单净流入": 10836120,
          "大单净流入": -4085349,
          "超大单净流入": -556237
        },
        {
          "日期": '2023/5/10',
          "主力净流入": 2277471,
          "小单净流入": -2980312,
          "中单净流入": 702841,
          "大单净流入": 995138,
          "超大单净流入": 1282333
        },
        {
          "日期": '2023/5/11',
          "主力净流入": 11121691,
          "小单净流入": -8518593,
          "中单净流入": -2603097,
          "大单净流入": 5422567,
          "超大单净流入": 5699124
        },
        {
          "日期": '2023/5/12',
          "主力净流入": -779731,
          "小单净流入": -1921179,
          "中单净流入": 2700910,
          "大单净流入": 4648378,
          "超大单净流入": -5428109
        },
        {
          "日期": '2023/5/15',
          "主力净流入": -4990457,
          "小单净流入": -1074064,
          "中单净流入": 6064521,
          "大单净流入": -219348,
          "超大单净流入": -4771109
        },
        {
          "日期": '2023/5/16',
          "主力净流入": -6192606,
          "小单净流入": -9691154,
          "中单净流入": 15883761,
          "大单净流入": 1224612,
          "超大单净流入": -7417218
        },
        {
          "日期": '2023/5/17',
          "主力净流入": 507081,
          "小单净流入": -4584139,
          "中单净流入": 4077058,
          "大单净流入": -445318,
          "超大单净流入": 952399
        },
        {
          "日期": '2023/5/18',
          "主力净流入": -9975276,
          "小单净流入": 1464694,
          "中单净流入": 8510581,
          "大单净流入": -6598602,
          "超大单净流入": -3376674
        },
        {
          "日期": '2023/5/19',
          "主力净流入": -5608059,
          "小单净流入": 3455880,
          "中单净流入": 2152179,
          "大单净流入": -4401381,
          "超大单净流入": -1206678
        }
      ]
    },
    xAxis: {
      type: 'category',
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        }
      },
      axisLabel: { //  如果这个字段不设置，echarts会根据屏宽及横坐标数据自动给出间隔
        interval: 5,
        rotate: 40, // 横坐标上label的倾斜度
        fontSize:8
      },

      // splitLine: { 								// x轴分割线的配置
      //   show: true,
      //   lineStyle: {
      //     color: ['#FFFFFF']
      //   }


      // },
    },
    yAxis: [
      {
        type: 'value',
        name: '单位：元',
        //axisLabel: {formatter: '{value} 元'},
        axisLabel: {
          formatter: (value) => {
            if (value >= 10000) {
              value = (value / 10000) + 'W';
            }
            if (value < + -1000) {
              value = (value / 10000) + 'w';
            }
            return value;
          },
          textStyle: {
            color: '#ffffff',  //更改坐标轴文字颜色
            fontSize: 12      //更改坐标轴文字大小
          }
        }
      }
    ],
    series: [
      {
        type: 'line',
        symbol: "none",
      },
      {
        type: 'line',
        symbol: "none",
      },
      {
        type: 'line',
        symbol: "none",
      },
      {
        type: 'line',
        symbol: "none",
      },
      {
        type: 'line',
        symbol: "none",
      },
    ],

  };

  // 把配置给实例对象
  myChart.setOption(option);
  window.addEventListener("resize", function() {
    myChart.resize();
  });

  // 数据变化
  // var dataAll = [
  //   { data: [19547, 12380, 16275, 14745, 46960, 33549, 16871, 37578, 26452, 44327, 34173, 29704] }
  // ];

  $(".pie h2 ").on("click", "a", function() {
    option.series[0].data = dataAll[$(this).index()].data;
    myChart.setOption(option);
  });
})();

// 折线图定制
(function() {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.querySelector(".bar1 .chart"));


  // 2. 指定配置和数据
  var option = {

    tooltip: {
      // 通过坐标轴来触发
      trigger: "axis"
    },
    
    grid: {
      top: "20%",
      left: "3%",
      right: "4%",
      bottom: "3%",
      show: true,
      borderColor: "#012f4a",
      containLabel: true
    },

    xAxis: [
      {
        type: 'category',
        data: ['2018-12-31', '2019-12-31', '2020-12-31', '2021-12-31', '2022-12-31'],
        axisLine: {
          lineStyle: {
            color: "#ffffff"//x轴轴线颜色
          }
        }

      }
    ],
    yAxis: [
      {
        type: 'value',
        name: '单位:亿元',
        nameTextStyle: {
          color: "#ffffff",
          fontSize: 10,
        },
        axisLabel: {
          textStyle: {
            color: '#ffffff',  //坐标的字体颜色
          },
        },
        
      }
    ],

    series: [
      {
        name: '医疗器械制造-利润',
        type: 'bar',
        stack: 'Ad',
        emphasis: {
          focus: 'series'
        },
        data: [3.692, 4.253, 5.37, 4.86, 4.053]
      },
      {
        name: '其他（补充）-利润',
        type: 'bar',
        stack: 'Ad',
        emphasis: {
          focus: 'series'
        },
        data: [0.4696, 0.3517, 0.3312, 0.4373, 0.4425]
      },
      {
        name: '医疗器械制造-成本',
        type: 'bar',
        stack: 'next',
        emphasis: {
          focus: 'series'
        },
        data: [5.321, 5.055, 5.422, 6.16, 6.166]
      },
      {
        name: '其他（补充）-成本',
        type: 'bar',
        stack: 'next',
        emphasis: {
          focus: 'series'
        },
        data: [0.06262, 0.1638, 0.1951, 0.1042, 0.09977]
      },
      {
        name: 'Total-主营收入(亿)',
        type: 'bar',
        barWidth: 10,
        data: [9.5453, 9.8234, 11.3163, 11.5615, 11.2123],
        emphasis: {
          focus: 'series'
        },
        markLine: {
          lineStyle: {
            type: 'dashed'
          },
          data: [[{ type: 'min' }, { type: 'max' }]]
        }
      },
    ]
  };
  // 3. 把配置和数据给实例对象
  myChart.setOption(option);

  // 重新把配置好的新数据给实例对象
  myChart.setOption(option);
  window.addEventListener("resize", function() {
    myChart.resize();
  });
})();

// 饼形图定制
// 折线图定制
(function() {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.querySelector(".bar2 .chart"));

  option = {
    color: ["#2f89cf"],
    tooltip: {
      trigger: "item",
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    grid: {
      left: "0%",
      top: "10px",
      right: "0%",
      bottom: "4%",
      containLabel: true
    },
    xAxis: [
      {
        type: "category",
        data: ["东方生物", "安旭生物", "博拓生物", "行业平均", "行业中值", "万东医疗"],
        axisTick: {
          alignWithLabel: true
        },
        axisLabel: {
          textStyle: {
            color: "#ffffff",
            fontSize: "12"
          }
        },
        axisLine: {
          show: false
        }
      }
    ],
    yAxis: [
      {
        type: "value",
        axisLabel: {
          textStyle: {
            color: "#ffffff",
            fontSize: "12"
          }
        },
        axisLine: {
          lineStyle: {
            color: "rgba(255,255,255,.1)"
            // width: 1,
            // type: "solid"
          }
        },
        splitLine: {
          lineStyle: {
            color: "rgba(255,255,255,.1)"
          }
        }
      }
    ],
    series: [
      {
        name: "3年平均ROE",
        type: "bar",
        barWidth: "35%",
        data: [85.88, 84.11, 83.63, 20.97, 17.5, 7.64],
        itemStyle: {
          barBorderRadius: 5
        }
      },
      {
        data: [85.88, 84.11, 83.63, 20.97, 17.5, 7.64],
        type: 'line',
        color: 'red'
      }
    ]
  };

  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option);
  window.addEventListener("resize", function() {
    myChart.resize();
  });
})();
// 学习进度柱状图模块
(function() {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.querySelector(".pie1 .chart"));
  var option = {
    // legend: {
    //   top: "48%",
    //   itemWidth: 20,
    //   itemHeight: 10,
    //   textStyle: {
    //     color: "rgba(255,255,255,.5)",
    //     fontSize: "12"
    //   }
    // },
    grid: {
      left: "0%",
      top: "15px",
      right: "1%",
      bottom: "0%",
      containLabel: true
    },
    tooltip: {
      trigger: "item",
      formatter: "{b} : {c} ({d}%)"
    },
    // 注意颜色写的位置
    color: [
      "#F08080",
      "#5F9EA0",
      "#DEB887",
      "#D2691E",
      "#FFE4C4",
      "#8B4513",
      '#DB7093',
      "#FFC0CB",
      "#800000",
      "#F4A460"

    ],
    series: [
      {
        name: "",
        type: "pie",
        center: ['50%', '50%'],
        // 如果radius是百分比则必须加引号
        radius: '70%',
        data: [
          { value: 7897883, name: "上海云锋新创股权投资中心(有限合伙)" },
          { value: 7359015, name: "中国银行股份有限公司-华宝中证医疗交易型开放式指数证券投资基金" },
          { value: 4551200, name: "侯志平" },
          {
            value: 4938333
            , name: "北京万东医疗科技股份有限公司-2022年员工持股计划"
          },
          {
            value: 4365000
            , name: "吴庆"
          },
          {
            value: 6520029
            , name: "林金坤"
          },
          {
            value: 4093372
            , name: "栗建伟"
          },
          {
            value: 18031825
            , name: "江苏鱼跃科技发展有限公司"
          },
          {
            value: 157335122
            , name: "美的集团股份有限公司"
          },
          {
            value: 4000059
            , name: "赵家礼"
          }
        ].sort(function (a, b) { return a.value - b.value; }).reverse(),
        // 修饰饼形图文字相关的样式 label对象
        label: {
          fontSize: 10,
          formatter: function (param) {
            console.log("text", param)
            let text = param.data.name;
            if (text.length < 4) {
              // return '{name|{b}}\n{value|{d}%( {c})}'
              return text 
            } else {
              return text.substring(0, 4) 
            }
          },
        },
        // 修饰引导线样式
        labelLine: {
          // 连接到图形的线长度
          length: 10,
          // 连接到文字的线长度
          length2: 10
        }
      }
    ]
  };
  

  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option);
  window.addEventListener("resize", function() {
    myChart.resize();
  });
})();
// 折线图 优秀作品
(function() {
  // 基于准备好的dom，初始化echarts实例
  var myChart = echarts.init(document.getElementById('main1'));
  var option1={
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '8%',
      bottom: '2%',
      top:'15px',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      axisLabel: {
        textStyle: {
          color: "#ffffff",
          fontSize: "10"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
      },
    },
      boundaryGap: false,
      data: ['2022-03-31','2022-06-30','2022-09-30','2022-12-31', '2023-03-31']
    },
    yAxis: {
      type: 'value',
      axisLabel:{
      textStyle: {
        color: '#ffffff',  //更改坐标轴文字颜色
        fontSize: 12      //更改坐标轴文字大小
      }
    }
    },
    series: [
      {
        name: '毛利率(%)',
        type: 'line',
        stack: 'Total',
        data: [47.68,44.21,44.34,44.11,40.01]
      },
      {
        name: '净利率(%)',
        type: 'line',
        stack: 'Total',
        data: [12.05,13.05,14.1,15.34,11.63]
      },
      {
        name: '净资产收益率(%)',
        type: 'line',
        stack: 'Total',
        data: [1.02, 1.72, 2.71, 4.37, 0.66]
      },
      {
        name: '总资产收益率(%)',
        type: 'line',
        stack: 'Total',
        data: [0.65,1.51,2.59, 4.23,0.56]
      },
      {
        name: '营业利润率(%)',
        type: 'line',
        stack: 'Total',
        data: [14.47,15.55,18.12,17.17,13.9]
      }
    ]
  };
 

  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option1);

  var myChart = echarts.init(document.getElementById('main2'));
  var option2 = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '8%',
      bottom: '2%',
      top: '15px',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      axisLabel: {
        textStyle: {
          color: "#ffffff",
          fontSize: "10"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      boundaryGap: false,
      data: ['2022-03-31', '2022-06-30', '2022-09-30', '2022-12-31', '2023-03-31']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        textStyle: {
          color: '#ffffff',  //更改坐标轴文字颜色
          fontSize: 12      //更改坐标轴文字大小
        }
      }
    },
    series: [
      {
        name: '营业总收入同比增长(%)',
        type: 'line',
        stack: 'Total',
        data: [-12.25, -7.74, -8.5, -3.02, 21.12]
      },
      {
        name: '营业利润增长率(%)',
        type: 'line',
        stack: 'Total',
        data: [-48.21, -29.63, -12.47,-7.76, 16.32]
      },
      {
        name: '净资产增长率(%)',
        type: 'line',
        stack: 'Total',
        data: [86.43, 87.17, 89.00, 92.21, 0.66]
      },
      {
        name: '总资产增长率(%)',
        type: 'line',
        stack: 'Total',
        data: [73.18,74.26, 77.82, 82.99, 0.16]
      },
      {
        name: '归属净利润同比增长(%)',
        type: 'line',
        stack: 'Total',
        data: [-49.73, -28.72, -14.29, -4.27, 23.57]
      }
    ]
  };


  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option2);

  var myChart = echarts.init(document.getElementById('main3'));
  var option3 = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '8%',
      bottom: '2%',
      top: '15px',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      axisLabel: {
        textStyle: {
          color: "#ffffff",
          fontSize: "10"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      boundaryGap: false,
      data: ['2022-03-31', '2022-06-30', '2022-09-30', '2022-12-31', '2023-03-31']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        textStyle: {
          color: '#ffffff',  //更改坐标轴文字颜色
          fontSize: 12      //更改坐标轴文字大小
        }
      }
    },
    series: [
      {
        name: '固定资产周转率(次)',
        type: 'line',
        stack: 'Total',
        data: [1.23, 2.69, 4.32, 6.49, 1.51]
      },
      {
        name: '应收账款周转率(次)',
        type: 'line',
        stack: 'Total',
        data: [1.069, 2.205, 3.291, 4.373, 0.791]
      },
      {
        name: '存货周转率(次)',
        type: 'line',
        stack: 'Total',
        data: [0.494, 1.167, 1.769, 2.719, 0.52]
      },
      {
        name: '总资产周转率(次)',
        type: 'line',
        stack: 'Total',
        data: [0.054, 0.116, 0.183, 0.276, 0.048]
      }
    ]
  };


  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option3);

  var myChart = echarts.init(document.getElementById('main4'));
  var option4 = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '8%',
      bottom: '2%',
      top: '15px',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      axisLabel: {
        textStyle: {
          color: "#ffffff",
          fontSize: "10"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      boundaryGap: false,
      data: ['2022-03-31', '2022-06-30', '2022-09-30', '2022-12-31', '2023-03-31']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        textStyle: {
          color: '#ffffff',  //更改坐标轴文字颜色
          fontSize: 12      //更改坐标轴文字大小
        }
      }
    },
    series: [
      {
        name: '产权比率',
        type: 'line',
        stack: 'Total',
        data: [0.091, 0.093, 0.105, 0.12, 0.114]
      },
      {
        name: '流动比率',
        type: 'line',
        stack: 'Total',
        data: [11.28, 10.9, 9.731, 8.67, 9.081]
      },
      {
        name: '速动比率',
        type: 'line',
        stack: 'Total',
        data: [10.56, 10.24, 9.084, 8.128, 8.4]
      },
      {
        name: '利息保障倍数',
        type: 'line',
        stack: 'Total',
        data: [-6.3, -2.75, -2.04, -2.19, -1.06]
      }
    ]
  };


  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option4);

  var myChart = echarts.init(document.getElementById('main5'));
  var option5 = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '8%',
      bottom: '2%',
      top: '15px',
      containLabel: true
    },

    xAxis: {
      type: 'category',
      axisLabel: {
        textStyle: {
          color: "#ffffff",
          fontSize: "10"
        }
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      boundaryGap: false,
      data: ['2022-03-31', '2022-06-30', '2022-09-30', '2022-12-31', '2023-03-31']
    },
    yAxis: {
    
      type: 'value',
      axisLabel: {
        textStyle: {
          color: '#ffffff',  //更改坐标轴文字颜色
          fontSize: 12      //更改坐标轴文字大小
        }
      }
    },
    series: [
      {
        name: '经营活动产生的现金流量净额(亿)',
        type: 'line',
        stack: 'Total',
        data: [0.256, 0.209, 0.727, 1.854, -0.446]
      },
      {
        name: '投资活动产生的现金流量净额(亿)',
        type: 'line',
        stack: 'Total',
        data: [1.286, -2.892, -5.545, 1.502, -1.530]
      },
      {
        name: '筹资活动产生的现金流量净额(亿)',
        type: 'line',
        stack: 'Total',
        data: [20.54, 20.63, 20.31, 20.25, -0.006]
      },
      {
        name: '总现金流量净额(亿)',
        type: 'line',
        stack: 'Total',
        data: [21.57, 17.95, 15.49, 2.368, -1.983]
      }
    ]
  };


  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option5);

  var myChart = echarts.init(document.getElementById('main6'));
  var option6 = {
    tooltip: {
      confine: true,
    },
    radar: {
      name: {//每个方向的文字配置：也就是，软件，业务，技能，素质，爱好这些字的配置
        show: true,
        fontSize: 10,
        color: "#FFFFFF",
      },
      nameGap:5,
      // shape: 'circle',
      indicator: [
        { name: '盈利能力', max: 5.0 },
        { name: '成长能力', max: 5.0 },
        { name: '运营能力', max: 5.0 },
        { name: '补偿能力', max: 5.0 },
        { name: '现金能力', max: 5.0 },

      ]
    },
    series: [
      {
        type: 'radar',
        data: [

          {
            value: [2.75, 3.50, 3.25, 4.50, 1.00],
          }
        ]
      }
    ]
  };


  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option6);

  window.addEventListener("resize", function() {
    myChart.resize();
  });
})();

// 点位分布统计模块
(function() {
  // 1. 实例化对象
  var myChart = echarts.init(document.querySelector(".bar3  .chart"));
  // 2. 指定配置项和数据
  var option = {
    title: {
      subtext: '单位：万元',
      x: '3%',
      y: '80%'
    },
    grid: {
      left: "0%",
      top: "15px",
      right: "1%",
      bottom: "0%",
      containLabel: true
    },

    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        label: {
          backgroundColor: '#6a7985'
        }
      },
    },
    // 注意颜色写的位置
    color: ['#ff3399', '#acd6ff', '#ffdc35', '#f75000', '#642100'],

    dataset: {
      //维度顺序

      source: [
        {
          "项目名称": "医学影像云平台项目",
          "计划投资(万元)": 10000,
          "已投入募集资金(万元)": 0
        },
        {
          "项目名称": "营销服务体系建设项目",
          "计划投资(万元)": 5000,
          "已投入募集资金(万元)": 1033.04
        },
        {
          "项目名称": "DR及DRF产品研发及产业化项目",
          "计划投资(万元)": 35648.58,
          "已投入募集资金(万元)": 4007.66
        },
        {
          "项目名称": "DSA产品研发及产业化项目",
          "计划投资(万元)": 23339.31,
          "已投入募集资金(万元)": 4547.05
        },
        {
          "项目名称": "CT产品研发及产业化项目",
          "计划投资(万元)": 26693.8,
          "已投入募集资金(万元)": 6750.44
        },
        {
          "项目名称": "MRI产品研发及产业化项目",
          "计划投资(万元)": 44412.54,
          "已投入募集资金(万元)": 6999.02
        },
        {
          "项目名称": "投资上海陆自企业管理咨询中心(有限合伙)",
          "计划投资(万元)": 28009.8,
          "已投入募集资金(万元)": 14765.7
        },
        {
          "项目名称": "偿还银行贷款项目",
          "计划投资(万元)": 21950,
          "已投入募集资金(万元)": 21950
        },
        {
          "项目名称": "高性能DR、MRI、CT影像诊断设备产业化项目",
          "计划投资(万元)": 30521,
          "已投入募集资金(万元)": 29812.15
        },
        {
          "项目名称": "补充流动资金",
          "计划投资(万元)": 78228.17,
          "已投入募集资金(万元)": 74597.36
        }
      ]
    },
    xAxis: {
      type: 'value',

      axisLine: {
        lineStyle: {
          color: "#ffffff",
        }
      },
      axisLabel: { //  如果这个字段不设置，echarts会根据屏宽及横坐标数据自动给出间隔
        interval: 5,
        rotate: 25, // 横坐标上label的倾斜度
        fontSize: 10,
      },
      // splitLine: { 		// x轴分割线的配置
      //   show: true,
      //   lineStyle: {
      //     color: ['#f0f0f0']
      //   }
        
      // },
      // axisLabel: {
      //   formatter: (value) => {
      //     if (value >= 0) {
      //       value = (value) + '元';
      //     }
      //     return value;
      //   }
      // }
    },
    yAxis: [
      {
        type: 'category',

        axisLabel: {
          color: "#000",
          interval: 0,
          formatter: function (value) {
            if (value.length > 9) {
              return value.substring(0, 9) + "...";
            } else {
              return value;
            }
          },
          textStyle: {
            color: '#ffffff',  //更改坐标轴文字颜色
            fontSize: 12      //更改坐标轴文字大小
          }
        },
      },
    ],
    series: [
      {
        type: 'bar',
        symbol: "none",
      },
      {
        type: 'bar',
        symbol: "none",
      },
    ],
  };

  // 3. 配置项和数据给我们的实例化对象
  myChart.setOption(option);
  // 4. 当我们浏览器缩放的时候，图表也等比例缩放
  window.addEventListener("resize", function() {
    // 让我们的图表调用 resize这个方法
    myChart.resize();
  });
})();
