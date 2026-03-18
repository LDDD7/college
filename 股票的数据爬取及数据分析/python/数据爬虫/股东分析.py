import pandas as pd
from selenium import webdriver
from selenium.webdriver import ActionChains
from lxml import etree
from time import sleep
import re
import json

# 1、驱动网页
def webDriver(date):
    html="https://emweb.securities.eastmoney.com/PC_HSF10/ShareholderResearch/PageSDLTGD?code=SH600055&date="
    html=html+date
    browser = webdriver.Chrome("chromedriver.exe")
    browser.get(html)
    source = browser.page_source
    return source

# 2、抓取表格数据
def parseHTML(html):
    data = []
    selector = etree.HTML(html)

    # 提取网页中的含有字典的字符串
    dics = re.search(r'\[(.*?)\]', html)[0]
    dics = re.search(r'\[(.*?)\]', dics)[1]
    dics=dics.split('},')

    for d in dics:
        if '}' in d:
            d=json.loads(d) 
        else:
            d=json.loads(d+'}')
        HOLDER_NAME=d["HOLDER_NAME"]
        HOLDER_TYPE=d["HOLDER_TYPE"]
        SHARES_TYPE=d["SHARES_TYPE"]
        HOLD_NUM=d["HOLD_NUM"]
        FREE_HOLDNUM_RATIO=d["FREE_HOLDNUM_RATIO"]
        HOLD_NUM_CHANGE=d["HOLD_NUM_CHANGE"]
        CHANGE_RATIO=d["CHANGE_RATIO"]
        item={
        '股东名称':HOLDER_NAME,
        '股东性质':HOLDER_TYPE,
        '股份类型':SHARES_TYPE,
        '持股数(股)':HOLD_NUM,
        '占总流通股本持股比例':FREE_HOLDNUM_RATIO,
        '增减(股)':HOLD_NUM_CHANGE,
        '变动比例':CHANGE_RATIO
        }
        data.append(item)
    item=pd.DataFrame(data)
    return item


#3、实例化数据存表
data = pd.DataFrame()
date=['2023-03-31','2022-12-31','2022-09-30','2022-06-30','2022-03-31']

for d in date:
    html=webDriver(d)
    sleep(2)
    df=parseHTML(html)

    df['日期']=d
    df=df[['日期','股东名称','股东性质','股份类型','持股数(股)','占总流通股本持股比例','增减(股)','变动比例']]

    data=pd.concat([data,df],ignore_index=False)

data.to_excel('D://数据可视化技术//期末论文//数据//股东分析.xlsx',encoding='utf8',index=False)