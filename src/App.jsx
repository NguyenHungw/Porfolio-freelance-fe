import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Genstory from './components/Genstory';
import ELearning from './components/ELearning';
import Skills from './components/Skills';
import AIAudit from './components/AIAudit';
import './App.scss';

function App() {
    return (
        <div className="app">
            <Navbar />
            <main>
                <Hero />
                <Skills />
                <AIAudit />
                <Genstory />
                <ELearning />

                {/* Contact Section */}
                <section id="contact" className="section container contact-section">
                    <div className="contact-card">
                        <h2 className="section-title">Hãy Cùng Tạo Nên Điều <span className="text-gradient-purple">Kỳ Diệu</span></h2>
                        <p className="contact-description">
                            Hiện đang sẵn sàng cho các cơ hội làm việc tự do và hợp tác toàn thời gian.
                        </p>
                        <div className="contact-actions">
                            <a href="mailto:contact@example.com" className="btn btn-primary">
                                Bắt Đầu Dự Án
                            </a>
                            <a href="#" className="btn btn-secondary">
                                Xem CV
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <footer style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>
                <p>&copy; {new Date().getFullYear()} Nguyen Tien Hung.</p>
            </footer>
        </div >
    );
}

export default App;
