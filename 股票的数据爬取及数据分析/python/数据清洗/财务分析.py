import pandas as pd
df1 = pd.read_excel('../../data/数据清洗前/055财务分析_主要指标.xlsx')
df2 = pd.read_excel('../../data/数据清洗前/055财务分析_利润表.xlsx')
df3 = pd.read_excel('../../data/数据清洗前/055财务分析_现金流量表.xlsx')

lst1 = df1['  每股指标 ']
df1 = df1.drop(['  每股指标 '], axis=1)
df1.index = lst1
df1 = df1.iloc[:, :5]

lst2 = df2['利润表']
df2 = df2.drop(['利润表'], axis=1)
df2.index = lst2

time_list = []
for i in df2.columns:
    i = i.date()
    time_list.append(i)
df2.columns = time_list

lst3 = df3['现金流量表']
df3 = df3.drop(['现金流量表'], axis=1)
df3.index = lst3
df3 = df3.dropna()

time_list = []
for i in df3.columns:
    i = i.date()
    time_list.append(i)
df3.columns = time_list
df1.columns = time_list

dfs = pd.DataFrame()
dfs['毛利率(%)'] = df1.loc['  毛利率(%) ', :]
dfs['净利率(%)'] = df1.loc['  净利率(%) ', :]
dfs['净资产收益率(加权)(%)'] = df1.loc['  净资产收益率(加权)(%) ', :]
dfs['  总资产收益率(加权)(%) '] = df1.loc['  总资产收益率(加权)(%) ', :]
dfs['营业收入'] = df2.loc['营业收入', :]
dfs['利润总额'] = df2.loc['利润总额', :]
dfs['营业总收入同比增长(%)'] = df1.loc['  营业总收入同比增长(%) ', :]
dfs['归属净利润同比增长(%)'] = df1.loc['  归属净利润同比增长(%) ', :]
dfs['应收账款周转率(次)'] = df1.loc['  应收账款周转率(次)', :]

dfs['存货周转率(次)'] = df1.loc[' 存货周转率(次)', :]
dfs['总资产周转率(次)'] = df1.loc['  总资产周转率(次) ', :]
dfs['流动比率'] = df1.loc['  流动比率 ', :]
dfs['速动比率'] = df1.loc['  速动比率 ', :]

dfs['经营活动产生的现金流量净额'] = df3.loc['经营活动产生的现金流量净额', :]
dfs['投资活动产生的现金流量净额'] = df3.loc['投资活动产生的现金流量净额', :]
dfs['筹资活动产生的现金流量净额'] = df3.loc['筹资活动产生的现金流量净额', :]

dfs.T.to_excel('../../data/数据清洗后/财务分析主要数据.xlsx')