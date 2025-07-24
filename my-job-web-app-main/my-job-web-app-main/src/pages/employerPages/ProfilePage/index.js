import React from 'react';
import { Box, Card, Divider, Typography, Button } from '@mui/material';

import { TabTitle } from '../../../utils/generalFunction';
import ProfileCard from '../../components/employers/ProfileCard';

const profiles = null;

const ProfilePage = () => {
  TabTitle("Tìm kiếm ứng viên")

  if (!profiles) {
    return (
      <div style={{textAlign:'center',margin:'2rem'}}>
        <Button variant="contained" color="primary" onClick={()=>window.location.href='/'}>Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h5">Tìm kiếm ứng viên</Typography>

      <Divider sx={{ mt: 2, mb: 3 }} />
      <Box>
        {/* Start: Profile card */}
        <ProfileCard />
        {/* End: Profile card */}
      </Box>
    </Card>
  );
};

export default ProfilePage;
