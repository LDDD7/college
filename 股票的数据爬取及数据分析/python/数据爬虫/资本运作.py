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
    'https://emweb.securities.eastmoney.com/PC_HSF10/CapitalOperation/Index?type=web&code=sh600055#mjzjly-0')  # 个股资金流

time.sleep(2)  # 推迟调用线程的运行，可表示进程挂起的时间，这里让他推迟执行2秒

source = driver.page_source  # 获取页面源码
mytree = etree.HTML(source)  # 解析网页内容
tables = mytree.xpath('//div[@class="section first"]//tbody')  # 定位表格
for i in range(len(tables)):  # 循环表格
    onetable = []
    trs = tables[i].xpath('.//tr')  # 取出所有tr标签
    for tr in trs:
        ui = []
        for td in tr:
            texts = td.xpath(".//text()")  # 取出所有td标签下的文本
            mm = []
            for text in texts:
                mm.append(text.strip(""))  # 去掉所有空格、换行符
            ui.append(','.join(mm))
        onetable.append(ui)  # 整张表格

with open('055资本运作_募集资金来源1.csv', 'a', newline='') as file:  # 将数据写入文件 600105
    csv_file = csv.writer(file)
    for i in onetable:
        csv_file.writerow(i)  # 按行写入

tables2 = mytree.xpath('//div[@class="section"]//tbody')  # 定位表格
for i in range(len(tables2)):  # 循环表格
    onetable2 = []
    trs = tables2[i].xpath('.//tr')  # 取出所有tr标签
    for tr in trs:
        ui = []
        for td in tr:
            texts = td.xpath(".//text()")  # 取出所有td标签下的文本
            mm = []
            for text in texts:
                mm.append(text.strip(""))  # 去掉所有空格、换行符
            ui.append(','.join(mm))
        onetable2.append(ui)  # 整张表格

with open('055资本运作_项目进度1.csv', 'a', newline='') as file:  # 将数据写入文件 600105
    csv_file = csv.writer(file)
    for i in onetable:
        csv_file.writerow(i)  # 按行写入
time.sleep(2)
driver.close()  # 关闭当前窗口