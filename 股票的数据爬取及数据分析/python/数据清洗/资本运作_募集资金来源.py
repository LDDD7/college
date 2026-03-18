import pandas as pd
import time
df = pd.read_excel('../../data/数据清洗前/055资本运作_募集资金来源.xlsx')
dfs = df[['公告日期', '发行类别', '实际募集资金净额(万元)', '证券类别']]
time_list=[]
for i in dfs['公告日期']:
    i = i.date()
    time_list.append(i)
dfs['公告日期']=time_list

dfs.to_excel('../../data/数据清洗后/资本运作_募集资金来源.xlsx')
