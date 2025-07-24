import React from 'react';
import { Card, Button } from '@mui/material';

import { TabTitle } from '../../../utils/generalFunction';
import NotificationCard from '../../components/defaults/NotificationCard';

const notifications = null;

const NotificationPage = () => {
  TabTitle("MyJob thông báo")

  if (!notifications) {
    return (
      <div style={{textAlign:'center',margin:'2rem'}}>
        <Button variant="contained" color="primary" onClick={()=>window.location.href='/'}>Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <Card sx={{ p: { xs: 2, sm: 2, md: 2, lg: 3, xl: 3 } }}>
      {/* Start: NotificationCard */}
      <NotificationCard title="MyJob thông báo" />
      {/* End: NotificationCard  */}
      {(notifications || notifications.length === 0) && <div style={{textAlign:'center',margin:'2rem',color:'#888'}}>Chưa có dữ liệu</div>}
    </Card>
  );
};

export default NotificationPage;
