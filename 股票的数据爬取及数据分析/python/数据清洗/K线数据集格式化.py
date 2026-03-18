import pandas as pd
data=pd.read_excel('D:\数据可视化技术\期末论文\数据\工作簿1.xlsx')
data['date']=data['date'].dt.strftime('%Y-%m-%d')
data=data.drop(columns=['MA5','MA10','MA20','MA30','MA60'])
dataset=[]
for i in range(320):
    item=[]
    for j in range(6):
        item.append(data.iloc[i][j])
    dataset.append(item)



