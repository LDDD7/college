import pandas as pd
import numpy as np
df = pd.read_excel('../../data/数据清洗前/055资本运作_项目进度.xlsx')
dfs = df[['项目名称', '计划投资(万元)', '已投入募集资金(万元)','建设期(年)']]
dfs=dfs.replace('--', '')
dfs.to_excel('../../data/数据清洗后/资本运作_项目进度.xlsx')
