
pipeline {
    agent any

    environment {
        AWS_REGION = 'us-east-1'
        ECR_REPOSITORY = 'employee-app'
        CONTAINER_NAME = 'employee-management'
        APP_PORT = '3000'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading source code from GitHub'
                checkout scm
            }
        }

        stage('Install and Test') {
            steps {
                dir('app') {
                    sh 'npm install'
                    sh 'npm test'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build -t employee-management:${BUILD_NUMBER} .
                '''
            }
        }

        stage('ECR Login and Push') {
            steps {
                sh '''
                    ACCOUNT_ID=$(aws sts get-caller-identity \
                      --query Account --output text)

                    ECR_URL=${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com

                    aws ecr get-login-password --region ${AWS_REGION} |
                    docker login --username AWS --password-stdin ${ECR_URL}

                    docker tag employee-management:${BUILD_NUMBER} \
                      ${ECR_URL}/${ECR_REPOSITORY}:${BUILD_NUMBER}

                    docker push ${ECR_URL}/${ECR_REPOSITORY}:${BUILD_NUMBER}
                '''
            }
        }

        stage('Deploy on Same EC2') {
            steps {
                sh '''
                    docker rm -f ${CONTAINER_NAME} || true

                    docker run -d \
                      --restart unless-stopped \
                      --name ${CONTAINER_NAME} \
                      -p 127.0.0.1:${APP_PORT}:3000 \
                      employee-management:${BUILD_NUMBER}
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    sleep 5
                    curl --fail http://127.0.0.1:${APP_PORT}/health
                    docker ps
                '''
            }
        }
    }

    post {
        success {
            echo 'Employee application deployed successfully!'
        }

        failure {
            echo 'CI/CD pipeline failed. Check Jenkins console output.'
        }
    }
}
