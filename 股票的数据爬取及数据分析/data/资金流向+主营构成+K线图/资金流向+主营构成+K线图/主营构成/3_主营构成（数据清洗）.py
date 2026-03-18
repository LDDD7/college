# -*- coding: utf-8 -*-
"""
Created on Mon May 22 22:12:13 2023

@author: Lenovo
"""

import pandas as pd
import numpy as np

df = pd.read_csv('主营构成分析.csv')

# 切割csv数据
df_list = np.split(df, df[df.isnull().any(axis=1)].index) 
# print(df.columns)
# print(len(df_list)) # 6
new_list = df22, df21, df20, df19, df18 = df_list[:5] # new_list为近3年数据

# 根据已知表特点
# 去空行和更换表格columns(表第一行空行 第二行设columns)
# df21 = df21.dropna()
# df.columns = list
# df.drop([0], inplace=True)

def changeDf(df):
    if df.isnull().any(1).any() == True:   
        df = df.dropna()
        arr = df.values
        new_df = pd.DataFrame(arr[1:, :], columns=arr[0, :]) 
        # new_df['日期'] = new_df.columns[0]
        new_df.insert(1, '日期', new_df.columns[0])
        new_df.rename(columns = {new_df.columns[0]:'分类'},  inplace=True)
        return new_df
    else:
        # df['日期'] = df.columns[0]
        df.insert(1, '日期', df.columns[0])
        df.rename(columns = {df.columns[0]:'分类'},  inplace=True)
        return df
df22 = changeDf(df22)
df21 = changeDf(df21)
df20 = changeDf(df20)
df19 = changeDf(df19)
df18 = changeDf(df18)

# 百分比化小数
list = ['收入比例', '成本比例', '利润比例', '毛利率(%)']
for i in list:
    df22[i] = df22[i].str.strip('%').astype(float)/100    #Series.astype()将对象类型转化为指定的类型
    df21[i] = df21[i].str.strip('%').astype(float)/100 
    df20[i] = df20[i].str.strip('%').astype(float)/100 
    df19[i] = df19[i].str.strip('%').astype(float)/100 
    df18[i] = df18[i].str.strip('%').astype(float)/100 


def changeDw(df): # 单位转换---(/亿)
    list = ['主营收入(元)', '主营成本(元)', '主营利润(元)']
    for i in list:
        for m in range(len(df[i])):
            if '亿' in df[i][m]:
                df[i][m] = float(df[i][m].split('亿')[0])
            elif '万' in df[i][m]:
                df[i][m] = float(df[i][m].split('万')[0])/1e4
            else:
                pass
    # 重设columns
    new_col = ['分类', '日期', '主营构成', '主营收入(亿)', '收入比例', '主营成本(亿)', '成本比例', '主营利润(亿)',
           '利润比例', '毛利率(%)']
    df.columns = new_col
    return df
df22 = changeDw(df22)
df21 = changeDw(df21)
df20 = changeDw(df20)
df19 = changeDw(df19)
df18 = changeDw(df18)
    


name = "主营构成（改）.xlsx"
df.to_excel(name, index=False, sheet_name="原始数据")
with pd.ExcelWriter(name, mode='a', engine='openpyxl') as writer:
       df22.to_excel(writer, sheet_name="22年", index=False)
       df21.to_excel(writer, sheet_name="21年", index=False)
       df20.to_excel(writer, sheet_name="20年", index=False)
       df19.to_excel(writer, sheet_name="19年", index=False)
       df18.to_excel(writer, sheet_name="18年", index=False)
       
