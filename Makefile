backend_install: ; cd /home/project/ProductMS/backend ; mvn clean install -DskipTests ; mvn clean
backend_start: ; cd /home/project/ProductMS/backend ; mvn spring-boot:run
backend_sample_tests: ; cd /home/project/ProductMS/backend ; set -e; mvn test -Dtest=sampleTest ; junit-merge -o xunitreport.xml -d target/surefire-reports/
frontend_install: ; cd /home/project/ProductMS/frontend ; npm install --loglevel=error
frontend_start: ; cd /home/project/ProductMS/frontend ; npm start
frontend_sample_tests: ; cd /home/project/ProductMS/frontend ; npm run sample_tests