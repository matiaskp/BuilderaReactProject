import React from 'react';

function MacroCRMIframe() {
  return (
    <div className='MacroIframe' style={{ width: '100%', height: '100vh', overflow: 'hidden' }}>
      <iframe
        src="https://buildera.ae/catalog"
        style={{
          width: '80%',
          height: '100%',
          border: 'none',
          marginTop: '50px',
        }}
        title="MacroCRM Catalog"
      ></iframe>
    </div>
  );
}

export default MacroCRMIframe;
