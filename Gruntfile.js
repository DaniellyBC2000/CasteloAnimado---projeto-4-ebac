module.exports = function(grunt){
        grunt.initConfig({
            pkg: grunt.file.readJSON('package.json'),
            less:{
                development:{
                    files: {
                        'dev/styles/main.css': 'src/styles/main.less'
                    }	
                },
                production: {
                    options: {
                        compress: true,
                    },
                    files: {
                        'dist/styles/main.min.css': 'src/styles/main.less'
                    }
                }
            },
            watch:{
	            less:{
		            files: ['src/styles/**/*.less'],
		            tasks: ['less:development']
                },
                html: {
                    files: ['src/index.html'],
                    tasks: ['replace:dev']
                },
                images: {
                    files: ['src/images/**/*'],
                    tasks: ['copy:images']
                }
            },
            replace: {
                dev: {
                    options: {
                        patterns: [
                            {
                                match: 'ENDERECO_DO_CSS',
                                replacement: './styles/main.css'
                            },
                            {
                                match: 'ENDERECO_DO_JS',
                                replacement: '../src/scripts/main.js'
                            },
                            {
                                match: 'ENDERECO_DAS_IMAGENS',
                                replacement: './images'
                            },
                            {
                                match: 'ENDERECO_DO_BOOTSTRAP_CSS',
                                replacement: './lib/bootstrap.min.css'
                            },
                            {
                                match: 'ENDERECO_DO_BOOTSTRAP_JS',
                                replacement: './lib/bootstrap.bundle.min.js'
                            }
                        ]
                    },
                    files: [
                        {
                            expand: true,
                            flatten: true,
                            src: ['src/index.html'],
                            dest: 'dev/'
                        }
                    ]
                },
                dist: {
                    options: {
                        patterns: [
                            {
                                match: 'ENDERECO_DO_CSS',
                                replacement: './styles/main.min.css'
                            },
                            {
                            match: 'ENDERECO_DO_JS',
                            replacement: './scripts/main.min.js'
                            },
                            {
                                match: 'ENDERECO_DAS_IMAGENS',
                                replacement: './images'
                            },
                            {
                                match: 'ENDERECO_DO_BOOTSTRAP_CSS',
                                replacement: './lib/bootstrap.min.css'
                            },
                            {
                                match: 'ENDERECO_DO_BOOTSTRAP_JS',
                                replacement: './lib/bootstrap.bundle.min.js'
                            }
                        ]
                    },
                    files: [
                        {
                            expand: true,
                            flatten: true,
                            src: ['prebuild/index.html'],
                            dest: 'dist/'
                        }
                    ]
                },
            },
            imagemin: {
                    dynamic: {
                        files: [{
                            expand: true,
                            cwd: 'src/images/',
                            src: ['**/*'],
                            dest: 'dist/images/',
                            filter: 'isFile'
                        }]
                    }
                },

            htmlmin: {
                dist: {
                    options: {
                        removeComments: true,
                        collapseWhitespace: true,
                    },
                    files: {
                        'prebuild/index.html': 'src/index.html'
                    }
                }
            },

            copy: {
                images: {
                    expand: true,
                    cwd: 'src/images/',
                    src: ['**/*'],
                    dest: 'dev/images/',
                    filter: 'isFile'
                },
                bootstrapDev: {
                    expand: true,
                    cwd: 'lib/',
                    src: ['**/*'],
                    dest: 'dev/lib/',
                    filter: 'isFile'
                },
                bootstrapDist: {
                    expand: true,
                    cwd: 'lib/',
                    src: ['**/*'],
                    dest: 'dist/lib/',
                    filter: 'isFile'
                }
            },

            clean: ['prebuild'],
            uglify: {
                target: {
                    files: {
                        'dist/scripts/main.min.js': 'src/scripts/main.js'
                    }
                }
        }
        })

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-concurrent');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-replace');
    grunt.loadNpmTasks('grunt-contrib-htmlmin');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-imagemin');
    grunt.loadNpmTasks('grunt-contrib-copy');

    grunt.registerTask('default', ['watch']);
    grunt.registerTask('build', ['less:production', 'htmlmin:dist', 'replace:dist', 'clean', 'uglify', 'imagemin', 'copy:bootstrapDist']);
    grunt.registerTask('dev', ['less:development', 'replace:dev', 'copy:images', 'copy:bootstrapDev']);


}