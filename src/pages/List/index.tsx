import React, { useState, useEffect, useCallback } from "react"
import { ArrowDown, ArrowUp } from '@react-vant/icons'
import { Tabs, Popup, type PopupPosition, Cell, List } from 'react-vant'
import axios from "axios"
import './index.scss'

// 标签项接口
interface TabItem {
  id: number
  name: string
}

// 列表项接口
interface ListItem {
  id: number
  tabId: number
  name: string
  img: string
}

const Lists: React.FC = () => {
  // 标签列表
  const [tabList, setTabList] = useState<TabItem[]>([])
  // 弹窗显示状态
  const [popupState, setPopupState] = useState<PopupPosition>('')
  // 当前选中的标签ID（默认-1表示全部）
  const [activeTabId, setActiveTabId] = useState<number>(-1)
  // 列表数据
  const [list, setList] = useState<ListItem[]>([])
  // 搜索关键词
  const [searchValue, setSearchValue] = useState('')
  // 分页页码
  const [page, setPage] = useState(1)
  // 加载完成状态（无更多数据）
  const [finished, setFinished] = useState<boolean>(false)
  // 加载中状态（防止重复请求）
  const [loading, setLoading] = useState<boolean>(false)

  // 获取标签列表 - 增加错误处理
  const getTabList = useCallback(async () => {
    try {
      const res = await axios.get('/tab')
      setTabList(res.data)
      // 默认选中第一个标签（如果有）
      if (res.data.length > 0 && activeTabId === -1) {
        setActiveTabId(res.data[0].id)
      }
    } catch (error) {
      console.error('获取标签列表失败：', error)
    }
  }, [activeTabId])

  // 获取列表数据 - 封装成可复用函数，增加错误处理
  const getList = useCallback(async (isLoadMore = false) => {
    // 加载中时不重复请求
    if (loading) return
    
    try {
      setLoading(true)
      let url = `/list?_page=${page}&_limit=4`
      // 关键词筛选
      if (searchValue) {
        url += `&name_like=${searchValue}`
      }
      // 标签筛选（-1表示不筛选）
      if (activeTabId !== -1) {
        url += `&tabId=${activeTabId}`
      }

      const res = await axios.get(url)
      // 区分是否是加载更多：加载更多则追加数据，否则重置数据
      if (isLoadMore) {
        setList(prev => [...prev, ...res.data])
      } else {
        setList(res.data)
      }
      // 数据不足4条表示无更多数据
      setFinished(res.data.length < 4)
    } catch (error) {
      console.error('获取列表数据失败：', error)
      // 加载失败也标记加载完成，避免一直加载
      if (isLoadMore) setFinished(true)
    } finally {
      setLoading(false)
    }
  }, [page, searchValue, activeTabId, loading])

  // 初始化获取标签列表
  useEffect(() => {
    getTabList()
  }, [getTabList])

  // 标签/搜索关键词变化时，重置分页并重新请求列表
  useEffect(() => {
    setPage(1)
    setFinished(false)
    // 确保标签列表加载完成后再请求列表（避免tabId无效）
    if (tabList.length > 0) {
      getList()
    }
  }, [activeTabId, searchValue, tabList, getList])

  // 下拉加载更多
  const onLoad = async () => {
    // 无更多数据时不请求
    if (finished || loading) return
    // 页码+1后请求更多数据
    setPage(prev => prev + 1)
    // 等待页码更新后请求
    await new Promise(resolve => setTimeout(resolve, 0))
    getList(true)
  }

  // 打开弹窗
  const openPopup = () => setPopupState('top')
  // 关闭弹窗
  const closePopup = () => setPopupState('')
  // 弹窗中选择标签
  const handlePopupTabSelect = (id: number) => {
    setActiveTabId(id)
    closePopup()
  }

  return (
    <div className="list-container">
      {/* 搜索区域 */}
      <div className="search-wrapper">
        <input 
          type="text" 
          value={searchValue} 
          onChange={(e) => setSearchValue(e.target.value)} 
          placeholder="请输入搜索关键词"
        />
        <button onClick={() => {
          setPage(1)
          setFinished(false)
          getList()
        }}>搜索</button>
      </div>

      {/* 标签选择栏（Tabs + Popup） */}
      <Cell
        style={{ display: 'flex', alignItems: 'center' }}
        rightIcon={<ArrowDown onClick={openPopup} />}
        title="分类筛选"
      >
        <Tabs
          active={tabList.findIndex(item => item.id === activeTabId)}
          onChange={(index) => {
            const selectedTab = tabList[index as number]
            if (selectedTab) setActiveTabId(selectedTab.id)
          }}
        >
          {tabList.map(item => (
            <Tabs.TabPane key={item.id} title={item.name} />
          ))}
        </Tabs>
      </Cell>

      {/* 标签弹窗 */}
      <Popup
        visible={popupState === 'top'}
        style={{ height: '30%' }}
        position='top'
        onClose={closePopup}
        closeIcon={<ArrowUp />}
        closeIconPosition='bottom-right'
        closeable
      >
        <div className="popup-tab-list">
          {tabList.map(item => (
            <span
              key={item.id}
              style={{ 
                padding: '2px 12px', 
                fontSize: '14px',
                margin: '0 4px 8px',
                backgroundColor: activeTabId === item.id ? '#eee' : 'transparent',
                borderRadius: '4px',
                display: 'inline-block'
              }}
              onClick={() => handlePopupTabSelect(item.id)}
            >
              {item.name}
            </span>
          ))}
        </div>
      </Popup>

      {/* 列表区域（下拉加载更多） */}
      <div className="list-wrapper">
        <List 
          finished={finished} 
          onLoad={onLoad}
          finishedText="没有更多数据了"
        >
          {list.map(item => (
            <div
              key={item.id} // 修复key错误：使用item.id而非索引
              style={{ 
                padding: '12px', 
                fontSize: '14px',
                borderBottom: '1px solid #f5f5f5'
              }}
              onClick={() => console.log('列表项ID：', item.id)}
            >
              <img 
                src={item.img} 
                alt={item.name} // 修复alt属性：使用有意义的名称
                style={{ width: '80px', height: '80px', objectFit: 'cover' }}
              />
              <span style={{ marginLeft: '8px' }}>{item.name}</span>
            </div>
          ))}
        </List>
      </div>
    </div>
  )
}

export default Lists