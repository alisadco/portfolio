// Runs on the same TrueNAS Jenkins as TreadWay, using the server's own Docker. See deploy/README.md.
pipeline {
    agent any
    triggers { pollSCM('H/5 * * * *') }   // look for new commits every 5 minutes
    options {
        disableConcurrentBuilds()
        timestamps()
        timeout(time: 10, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '30'))
    }
    environment {
        TAG = "${env.BUILD_NUMBER}"
        WEB_PORT = '8089'
        APP = 'docker compose -p portfolio -f deploy/compose.yaml'
    }
    stages {
        stage('Build') {
            steps { sh 'docker build --pull -t portfolio-web:$TAG .' }
        }
        stage('Test') {
            steps {
                // starts the new image on its own, then opens the page and every file it uses
                sh '''
                    docker run -d --name portfolio-test-$TAG portfolio-web:$TAG
                    docker exec -i portfolio-test-$TAG sh -s < deploy/check.sh
                '''
            }
            post { always { sh 'docker rm -f portfolio-test-$TAG || true' } }
        }
        stage('Deploy') {
            when { expression { env.GIT_BRANCH?.endsWith('main') } }
            steps {
                sh '''
                    $APP up -d --wait --wait-timeout 60 || {
                        $APP logs --no-color --tail 100
                        exit 1
                    }
                '''
            }
        }
    }
}
