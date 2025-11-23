import React from 'react';

const AboutUs = () => {
    return (
        <div className="container py-5">
            <h1 className="text-center mb-5">About TIFFIN ON TIME</h1>
            <div className="row">
                <div className="col-md-6 mb-4">
                    <h3 className="mb-4">Origin Story</h3>
                    <p className="lead mb-4">
                        TIFFIN ON TIME was born from a simple yet frustrating problem faced by three engineering friends at NMAM Institute of Technology, Nitte: Pratham Anchan, Abhiram Bhat, and Adithya R. Shetty.
                    </p>
                    <p className="mb-4">
                        As busy students juggling classes, projects, and extracurricular activities, they often found themselves wasting precious time standing in long queues at the college canteen. The frustration of waiting for food when they could be studying or resting led them to brainstorm a solution.
                    </p>
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="card-title">Meet the Founders</h5>
                            <p className="card-text">
                                <span className="badge bg-info me-2">Pratham Anchan</span>
                                <span className="badge bg-success me-2">Abhiram Bhat</span>
                                <span className="badge bg-warning">Adithya R. Shetty</span>
                            </p>
                            <p className="card-text">
                                Together, they developed the SFW (Smart Food Web) project, transforming their idea into a reality that would benefit their entire college community.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 mb-4">
                    <h3 className="mb-4">Mission & Impact</h3>
                    <p className="lead mb-4">
                        Our mission is to revolutionize campus dining by providing a seamless pre-ordering platform that ensures timely, convenient meals for students.
                    </p>
                    <p className="mb-4">
                        We understand that college life is demanding, and every minute saved from queues can be redirected towards academic success, personal growth, or simply enjoying student life. By partnering directly with college canteens, we bridge the gap between hunger and satisfaction.
                    </p>
                    <p className="mb-4">
                        TIFFIN ON TIME empowers students to take control of their dining experience. Whether you're preparing for exams, attending back-to-back lectures, or participating in campus events, your favorite meals are ready when you are.
                    </p>
                    <p>
                        Join us in transforming the way students experience campus dining. With TIFFIN ON TIME, good food is not just a meal—it's a promise of convenience, quality, and timely delivery that supports your academic journey and enhances your college experience.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
