
pipeline {
    agent any

    options {
        timestamps()
    }

    environment {
        IMAGE_NAME = 'accesshub:latest'
        CONTAINER_NAME = 'accesshub-container'
        HOST_PORT = '8082'
        CONTAINER_PORT = '3000'
    }

    stages {

        stage('Checkout Source Code') {
            steps {
                echo 'Retrieving AccessHub source code from GitHub'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building AccessHub Docker image'
                sh 'docker build -t accesshub:latest .'
            }
        }

        stage('Deploy AccessHub') {
            steps {
                echo 'Deploying AccessHub container'

                sh '''
                    docker rm -f accesshub-container || true

                    docker run -d \
                        --name accesshub-container \
                        -p 8082:3000 \
                        --restart unless-stopped \
                        accesshub:latest
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Checking AccessHub deployment'

                sh 'docker ps --filter name=accesshub-container'

                sh 'docker logs --tail 20 accesshub-container'
            }
        }
    }

    post {
        success {
            echo 'AccessHub deployment completed successfully!'
        }

        failure {
            echo 'AccessHub pipeline failed. Check the console output.'
        }
    }
}
