# -*- coding: utf-8 -*-
"""
Created on Wed May 17 13:23:43 2023

@author: Lenovo
"""

from selenium import webdriver
from lxml import etree
import pandas as pd
import time
import csv  

def seleniumSelect(code, selectText):
    
    '''
    input:
        code 输入股票代码
        selectText f10查询关键字
    output:
        source 页面html源码 
        element_title 表格标题
        
    '''
    
    option = webdriver.ChromeOptions()   #网址获取
    option.add_argument('headless')  #无界面启动,即设置浏览器静默
    # 等价于 options.headless=True
    
    browser = webdriver.Chrome(options=option)  
    #等价于 driver = webdriver.Chrome(desired_capabilities=options.to_capablities())
    browser.get('https://www.eastmoney.com/') #东方财富
    time.sleep(2) #推迟调用线程的运行，可表示进程挂起的时间，这里让他推迟执行2秒
     
    # 定位输入
    input_55 = browser.find_element_by_id('code_suggest')
    input_55.send_keys(code) # 输入的股票代码
    #进入
    browser.find_element_by_id('search_view_btn1').click()
    
    # 切换窗口 browser.switch_to.window()
    # 或者 browser.switch_to.frame()
    # 定义一个handles用于获取窗口的句柄值
    handles = browser.window_handles
    # 按照句柄的下标来选择窗口（从0开始）
    # 切换至第二个窗口
    browser.switch_to.window(handles[1])
    
    
    # f10经营分析 
    browser.find_element_by_link_text(selectText).click()
    # 切换至第新窗口
    browser.switch_to.window(browser.window_handles[-1])
    # zygcfx_url = browser.current_url
    
    # 获取标题列表
    element_title = browser.find_element_by_xpath('//*[@id="zygcfx"]').text
    # element_title
    # Out[4]: '主营构成分析'

    # 表格
    source = browser.page_source #获取页面源码
    browser.quit()  #关闭webdriver
    
    return source, element_title

def htmlTables(source):  
    
    '''
    input:
        source 页面html源码 
    output:
        onetable 表格
        
    '''
    
    mytree = etree.HTML(source) #解析网页内容
    tables = mytree.xpath('//*[@id="templateDiv"]/div[2]') #定位表格
    
    for i in range(len(tables)): #循环表格
        onetable = []
        trs = tables[i].xpath('.//tr') #取出所有tr标签
        for tr in trs:
            ui = []
            for td in tr:
                texts = td.xpath(".//text()") #取出所有td标签下的文本
                mm = []
                for text in texts:
                    mm.append(text.strip("")) #去掉所有空格、换行符
                ui.append(','.join(mm))
            onetable.append(ui) #整张表格
    return onetable

def saveTables(table, element_title):
    
    '''
    input:
        table 输入已构成表格 
        element_title 表格名称
    output:
        csv文件
        
    '''
    
    path_zygcfx = '{}.csv'.format(element_title)
    with open(path_zygcfx, 'a', newline='', encoding='utf-8') as file: #将数据写入文件 
        csv_file = csv.writer(file)
        for i in table:
            csv_file.writerow(i) #按行写入


if __name__ == '__main__':
    code='600055'
    selectText = '经营分析'
    fir_selenium, fir_title = seleniumSelect(code, selectText) # 返回页面source,title
    sec_tables = htmlTables(fir_selenium) # 返回表
    thi_save_jyfx = saveTables(sec_tables, fir_title)

    # 去空行
    path_zygcfx = '主营构成分析.csv'
    data = pd.read_csv(path_zygcfx)
    res = data.dropna(how="all")
    res.to_csv(path_zygcfx, index=False)

