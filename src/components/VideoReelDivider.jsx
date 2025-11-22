import React from 'react';
// تأكد من أن المسار صحيح لملف الفيديو الخاص بك
import REEL_VIDEO_URL from '../assets/chocolate-cookies.mp4'; 

const VideoReelDivider = () => {
  return (
    <div 
      className="video-reel-divider"
      data-aos="zoom-in" // لإضافة تأثير حركي عند الظهور
    >
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        src={REEL_VIDEO_URL}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover', // يضمن تغطية الفيديو للمساحة المخصصة له
          display: 'block',
        }}
      />
      {/* يمكن إضافة طبقة تراكبية (Overlay) لجعل النص أو الأقسام اللاحقة أكثر وضوحاً إذا لزم الأمر */}
      <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.2)', // تظليل خفيف
          zIndex: 1, // تأكد من أن التظليل فوق الفيديو
      }} />
    </div>
  );
};

export default VideoReelDivider;