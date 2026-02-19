import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import BoardPage from '../pages/BoardPage'
import PrivateRouter from './PrivateRouter'
import MyPage from '../pages/mypage/MyPage'
import ErrorPage from '../pages/error/ErrorPage'
import AdminPage from '../pages/admin/AdminPage'
// 내부 페이지 라우팅 + Role 기반 보호
const AppRouter = () => {
  // flejrltmfh thksflgkf qutnrkqt
  // 리덕스에서 로그인 사용자 정보 ( ROLE ) 꺼내는 코드  추가
  //ROLE_USER, ROLE_MANAGER, ROLE_ADMIN
  const myRole = window.localStorage.getItem("role")
  console.log(myRole)
  return (
    <Routes>
      {/* 누구나 접근 가능(로그인 이후 영역이므로 AuthProvider는 통과한 상태) */}
      <Route path='/home' element={<HomePage />} />
      {/* 게시판 */}
      <Route
        path='/board'
        element={
          <PrivateRouter role={myRole} allowedRoles={['ROLE_USER','ROLE_MANAGER','ROLE_ADMIN']}>
            <BoardPage />
          </PrivateRouter>
        }
      >
      </Route>
      {/* 관리자 페이지 - ROLE_ADMIN만 허용 */}
      <Route
        path='/admin'
        element={
          <PrivateRouter
            role={myRole}
            allowedRoles={['ROLE_ADMIN']}
          >
            <AdminPage />
          </PrivateRouter>
        }
      > 
      </Route>

      {/* 마이페이지(대시보드) */}
      <Route
        path='/mypage'
        element={
          <PrivateRouter
            role={myRole}
            allowedRoles={['ROLE_USER']}
          >
            <MyPage />
          </PrivateRouter>
        }
      > 
      </Route>
      {/* 권한이 없을 때 보내는 페이지 */}
      <Route path='/error' element={<ErrorPage />} />
    </Routes>
  )
}

export default AppRouter