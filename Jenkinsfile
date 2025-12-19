pipeline {
    agent any

    environment {
        // Customize these or rely on Jenkins credentials/env vars
        DOCKER_REGISTRY = 'my-docker-registry' 
        DOCKER_CREDENTIALS_ID = 'docker-credentials-id'
        KUBE_CONFIG_ID = 'kube-config-id'
        IMAGE_NAME = 'genie-app'
        SCANNER_HOME = tool 'SonarQubeScanner'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build & Test') {
            steps {
                // Assuming tests are in the docker build or separate
                sh 'echo "Building and Testing..."'
                // If you had local tests:
                // sh 'cd app/server && npm install && npm test'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    sh "${SCANNER_HOME}/bin/sonar-scanner"
                }
            }
        }

        stage('Docker Build & Push') {
            steps {
                script {
                    docker.withRegistry("https://${DOCKER_REGISTRY}", "${DOCKER_CREDENTIALS_ID}") {
                        def appImage = docker.build("${DOCKER_REGISTRY}/${IMAGE_NAME}:${BUILD_NUMBER}")
                        appImage.push()
                        appImage.push("latest")
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withKubeConfig([credentialsId: "${KUBE_CONFIG_ID}"]) {
                    sh "sed -i 's|IMAGE_PLACEHOLDER|${DOCKER_REGISTRY}/${IMAGE_NAME}:${BUILD_NUMBER}|g' k8s/deployment.yaml"
                    sh 'kubectl apply -f k8s/'
                }
            }
        }
    }
}
