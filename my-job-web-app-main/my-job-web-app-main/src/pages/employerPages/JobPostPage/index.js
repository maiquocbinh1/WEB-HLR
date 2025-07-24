import React from 'react';
import { Card, Button } from '@mui/material';

import { TabTitle } from '../../../utils/generalFunction';
import JobPostCard from '../../components/employers/JobPostCard';

const jobPosts = null;

const JobPostPage = () => {
  if (!jobPosts) {
    return (
      <div style={{textAlign:'center',margin:'2rem'}}>
        <Button variant="contained" color="primary" onClick={()=>window.location.href='/'}>Quay lại trang chủ</Button>
      </div>
    );
  }
  TabTitle("Quản lý tin tuyển dụng")

  return (
    <Card sx={{ p: 3 }}>
      <JobPostCard />
    </Card>
  );
};

export default JobPostPage;
