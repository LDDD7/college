import pandas as pd
from selenium import webdriver
from openpyxl import load_workbook

# 1、驱动网页
def webDriver():
    html="https://emweb.securities.eastmoney.com/PC_HSF10/IndustryAnalysis/Index?type=web&code=SH600055#"
    browser = webdriver.Chrome("chromedriver.exe")
    browser.get(html)
    source = browser.page_source
    return source

# 2、抓取表格数据
def parseHTML(html):
    data=pd.read_html(html)
    return data

# 4、爬取表格右边
def nextPage(i):
    str1='Table'
    str2='Right'
    key=str1+str(i)+str2
    html = "https://emweb.securities.eastmoney.com/PC_HSF10/IndustryAnalysis/Index?type=web&code=SH600055#"
    browser = webdriver.Chrome("chromedriver.exe")
    browser.get(html)
    element=browser.find_element_by_id(key)
    element.click()
    source = browser.page_source
    return source

#4、实例化数据存表
data = pd.DataFrame()
html=webDriver()
df=parseHTML(html)

write = pd.ExcelWriter('D://数据可视化技术//期末论文//数据//东方财富同行比较.xlsx')
lis=['成长性比较','估值比较','杜邦分析比较']
for i in range(3):
    data=pd.DataFrame(df[i])
    data=data.dropna(axis=0,thresh=2)

    table=nextPage(i+1)
    table=parseHTML(table)
    table=pd.DataFrame(table[i])
    table=table.dropna(axis=0, thresh=2)

    data=pd.concat([data,table],axis=1)
    data.to_excel(write,sheet_name=lis[i])

write.save()

