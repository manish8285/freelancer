function TechstackSection() {
  return (
    <div id="techstack" className="section relative py-12 md:py-16 bg-gray-50">
      <div className="container xl:max-w-6xl mx-auto px-4">
        <header className="text-center mx-auto mb-8 lg:px-20">
          <h2 className="text-2xl leading-normal mb-2 font-bold text-black">Tech Stack</h2>
          <p className="text-gray-600 mx-auto">Primary tools and technologies I work with — focused on MERN and modern web tooling.</p>
        </header>

        <div className="flex flex-wrap justify-center items-center gap-4">
          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/mongodb.svg" alt="MongoDB" className="mx-auto mb-2 w-9 h-9" />
            <strong>MongoDB</strong>
            <div className="text-sm text-gray-500">Database</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/mysql.png" alt="MySQL" className="mx-auto mb-2 w-9 h-9" />
            <strong>MySQL</strong>
            <div className="text-sm text-gray-500">Relational DB</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/expressjs.png" alt="MySQL" className="mx-auto mb-2 w-9 h-9" />
            <strong>Express</strong>
            <div className="text-sm text-gray-500">Backend</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/reactjs.png" alt="MySQL" className="mx-auto mb-2 w-9 h-9" />
            <strong>React</strong>
            <div className="text-sm text-gray-500">Frontend</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/nodejs.png" alt="Node.js" className="mx-auto mb-2 w-9 h-9" />
            <strong>Node.js</strong>
            <div className="text-sm text-gray-500">Runtime</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/nextjs.png" alt="Next.js" className="mx-auto mb-2 w-9 h-9" />
            <strong>Next.js</strong>
            <div className="text-sm text-gray-500">SSR / Static</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/tailwindcss.png" alt="Tailwind CSS" className="mx-auto mb-2 w-9 h-9" />
            <strong>Tailwind CSS</strong>
            <div className="text-sm text-gray-500">Styling</div>
          </div>

          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/bootstrap.jpeg" alt="Bootstrap" className="mx-auto mb-2 w-9 h-9" />
            <strong>Bootstrap</strong>
            <div className="text-sm text-gray-500">Styling</div>
          </div>
          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/python.png" alt="Python" className="mx-auto mb-2 w-9 h-9" />
            <strong>Python/Flask</strong>
            <div className="text-sm text-gray-500">For Development</div>
          </div>
          <div className="px-4 py-3 bg-white border rounded text-center w-40">
            <img src="src/img/springboot.png" alt="Spring Boot" className="mx-auto mb-2 w-9 h-9" />
            <strong>Java/SpringBoot</strong>
            <div className="text-sm text-gray-500">Legacy Systems</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TechstackSection;
