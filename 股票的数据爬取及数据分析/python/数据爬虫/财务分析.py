# -*- coding: utf-8 -*-
"""
Created on Wed May 17 15:56:44 2023

@author: Lenovo
"""

from selenium import webdriver  # 导入模块，selenium导入浏览器驱动，用get方法打开浏览器
import time
import re
import csv  # 存储数据
from lxml import etree  # 数据的解析

option = webdriver.ChromeOptions()  # 网址获取
option.add_argument('headless')  # 无界面启动,即设置浏览器静默
# 等价于 options.headless=True
driver = webdriver.Chrome("E:\Chrome\Google\Chrome\Application\chromedriver.exe")
# 等价于 driver = webdriver.Chrome(desired_capabilities=options.to_capablities())
driver.get(
    'https://emweb.securities.eastmoney.com/PC_HSF10/NewFinanceAnalysis/Index?type=web&code=SH600055#zyzb-0')  # 个股资金流

time.sleep(2)  # 推迟调用线程的运行，可表示进程挂起的时间，这里让他推迟执行2秒

source = driver.page_source  # 获取页面源码
mytree = etree.HTML(source)  # 解析网页内容
# tables = mytree.xpath('//*[@id="F10MainTargetDiv"]/div') #定位表格
# for i in range(len(tables)): #循环表格
#     onetable = []
#     trs = tables[i].xpath('.//tr') #取出所有tr标签
#     for tr in trs:
#         ui = []
#         for td in tr:
#             texts = td.xpath(".//text()") #取出所有td标签下的文本
#             mm = []
#             for text in texts:
#                 mm.append(text.strip("")) #去掉所有空格、换行符
#             ui.append(','.join(mm))
#         onetable.append(ui) #整张表格

# with open('055财务分析_主要指标.csv', 'a', newline='') as file: #将数据写入文件 600105
#     csv_file = csv.writer(file)
#     for i in onetable:
#         csv_file.writerow(i) #按行写入

# lst=[2,3,4]
# lst2=['资产负债表','利润表','现金流量表']
# for i in lst:
#     tables2 = mytree.xpath(f'//div[@class="section"][{i}]') #定位表格
#     for j in range(len(tables2)): #循环表格
#         onetable2 = []
#         trs = tables2[j].xpath('.//tr') #取出所有tr标签
#         for tr in trs:
#             ui = []
#             for td in tr:
#                 texts = td.xpath(".//text()") #取出所有td标签下的文本
#                 mm = []
#                 for text in texts:
#                     mm.append(text.strip("")) #去掉所有空格、换行符
#                 ui.append(','.join(mm))
#             onetable2.append(ui) #整张表格
#     with open(f'055财务分析_{i}.csv', 'a', newline='') as file: #将数据写入文件 600105
#         csv_file = csv.writer(file)
#         for l in onetable2:
#             csv_file.writerow(l) #按行写入


# tables3 = mytree.xpath('//*[@id="AssetStatementTable"]') #定位表格
# for i in range(len(tables3)): #循环表格
#     onetable3 = []
#     trs = tables[i].xpath('.//tr') #取出所有tr标签
#     for tr in trs:
#         ui = []
#         for td in tr:
#             texts = td.xpath(".//text()") #取出所有td标签下的文本
#             mm = []
#             for text in texts:
#                 mm.append(text.strip("")) #去掉所有空格、换行符
#             ui.append(','.join(mm))
#         onetable3.append(ui) #整张表格
# with open('055财务分析_23年第一季度报表.csv', 'a', newline='',encoding='utf-8') as file: #将数据写入文件 600105
#     csv_file = csv.writer(file)
#     for i in onetable3:
#         csv_file.writerow(i) #按行写入


# tables4 = mytree.xpath('//div[@class="section"][5]/div[@class="content"][2]') #定位表格
# for i in range(len(tables4)): #循环表格
#     onetable4 = []
#     trs = tables4[i].xpath('.//tr') #取出所有tr标签
#     for tr in trs:
#         ui = []
#         for td in tr:
#             texts = td.xpath(".//text()") #取出所有td标签下的文本
#             mm = []
#             for text in texts:
#                 mm.append(text.strip("")) #去掉所有空格、换行符
#             ui.append(','.join(mm))
#         onetable4.append(ui) #整张表格
# with open('055财务分析_近5季度百分比报表.csv', 'a', newline='',encoding='utf-8') as file: #将数据写入文件 600105
#     csv_file = csv.writer(file)
#     for i in onetable4:
#         csv_file.writerow(i) #按行写入

time.sleep(2)
driver.close()  # 关闭当前窗口