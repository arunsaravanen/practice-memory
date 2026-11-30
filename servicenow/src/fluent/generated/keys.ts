import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'acl-field-note-create': {
                        table: 'sys_security_acl'
                        id: 'b85fa9086f38481fb62794488fc65439'
                    }
                    'acl-field-note-delete': {
                        table: 'sys_security_acl'
                        id: '0f7bc79dc9ff459eadf4a7f165df8e46'
                    }
                    'acl-field-note-field-create': {
                        table: 'sys_security_acl'
                        id: '2a0de2d48f4e45cca845250fd8b21d1c'
                    }
                    'acl-field-note-field-write': {
                        table: 'sys_security_acl'
                        id: 'a523a66cd82845e19cd1b13063d007ae'
                    }
                    'acl-field-note-read': {
                        table: 'sys_security_acl'
                        id: 'e32eccd8963840b6a3e2f5626fc79e81'
                    }
                    'acl-field-note-write': {
                        table: 'sys_security_acl'
                        id: '29bd2e7ca05c4260a37350e0582ccf6b'
                    }
                    'acl-question-log-create': {
                        table: 'sys_security_acl'
                        id: '8fdbbdba4c414876b4613992fb78c74a'
                    }
                    'acl-question-log-delete': {
                        table: 'sys_security_acl'
                        id: '8ebcbf7ab3d14c55ab4a198f8b578c36'
                    }
                    'acl-question-log-field-create': {
                        table: 'sys_security_acl'
                        id: '52d0f926e84f4eeaa2ee8d94c8986db7'
                    }
                    'acl-question-log-field-write': {
                        table: 'sys_security_acl'
                        id: '2801d95af64a4a03a456b7a1dd262fcb'
                    }
                    'acl-question-log-read': {
                        table: 'sys_security_acl'
                        id: '8d88e06d4ea74280af3eb95eaf43b3b8'
                    }
                    'acl-question-log-write': {
                        table: 'sys_security_acl'
                        id: '3e4f13b601974085903227117e266941'
                    }
                    'acl-retro-session-create': {
                        table: 'sys_security_acl'
                        id: '24622f7a12824559a2e46fe2baddef7b'
                    }
                    'acl-retro-session-delete': {
                        table: 'sys_security_acl'
                        id: '0b9d67bbabd946a08ad29e6ea5bd982e'
                    }
                    'acl-retro-session-field-create': {
                        table: 'sys_security_acl'
                        id: 'e0e898e4732d4f2cb0d068c459d9a324'
                    }
                    'acl-retro-session-field-write': {
                        table: 'sys_security_acl'
                        id: 'a360dc1934a34979bb254e0b4290dc20'
                    }
                    'acl-retro-session-read': {
                        table: 'sys_security_acl'
                        id: '56f95ae204874ceea574f3e6fd407e15'
                    }
                    'acl-retro-session-write': {
                        table: 'sys_security_acl'
                        id: '8e0964d6fc2345929a55a3610430b72f'
                    }
                    'acl-taxonomy-module-create': {
                        table: 'sys_security_acl'
                        id: 'a3872a1fe60343de9da661cf773173bb'
                    }
                    'acl-taxonomy-module-delete': {
                        table: 'sys_security_acl'
                        id: '0984e172e8dc4eb39b3481716290970f'
                    }
                    'acl-taxonomy-module-read': {
                        table: 'sys_security_acl'
                        id: 'f32446c1a1ce45bb8caee2271dc0309e'
                    }
                    'acl-taxonomy-module-write': {
                        table: 'sys_security_acl'
                        id: 'af072a223b5d44c599826be44dc3d25a'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'fe87447430dd44148e5cacbcbcd5309f'
                    }
                    dp_field_note_integration_type: {
                        table: 'sys_data_policy2'
                        id: '0d7c33b522f345daa517a54c8b2ee9bb'
                    }
                    dp_field_note_integration_type_rule: {
                        table: 'sys_data_policy_rule'
                        id: '6f59090a598148ee9e854c93d4206e06'
                    }
                    'module-app-engine-custom': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'f29ceb097c164f61afcd6dfeef41e37b'
                    }
                    'module-cmdb': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '522cdf3378934bff9d317f799f57565d'
                        deleted: true
                    }
                    'module-contract-management': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '20ad3b8b06c144ad87ce3f5587d7c568'
                        deleted: true
                    }
                    'module-contract-management-pro': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '07f4423d6ca24dc083926a8f2d8884eb'
                    }
                    'module-csm': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '716154e8a9134fea8345dc14a499e7a2'
                        deleted: true
                    }
                    'module-employee-center': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '0b10783425c3402c8db6ee3b89a50bf0'
                    }
                    'module-employee-center-pro': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '5d50bf866ac846feb3355c19e31b41df'
                    }
                    'module-fso-s2p': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'e736cff688f64df7b428a93553d8a72f'
                    }
                    'module-grc-irm': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '7c4a4f55cf49408dbe3d8202c10e04f6'
                        deleted: true
                    }
                    'module-hrsd': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'ad1f3106cbda4d4db7afed726bc82632'
                    }
                    'module-integration-hub': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '8faff44fb54c4f4eadc6119c9b332c50'
                    }
                    'module-itam': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'b80396a9d9bb4248a6646022fffc330b'
                        deleted: true
                    }
                    'module-itom': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '5a4d9139f3004cc596d0b3793f822ab9'
                        deleted: true
                    }
                    'module-itsm': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '09672c3b86ac45169ee9aa83c7fee812'
                        deleted: true
                    }
                    'module-legal-sd': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '72f9e16045914bc88d2a6f71d17d74d7'
                        deleted: true
                    }
                    'module-legal-service-delivery': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '9349c519fcd2425881f334ba7cb3321a'
                    }
                    'module-platform-core': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'db59e1800979455d9fcf57d15b2d78a5'
                    }
                    'module-secops': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'e476fadf0db64f89866a1280ee74b11d'
                        deleted: true
                    }
                    'module-spm-ppm': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'ece2ed076c9b4958a77df254c83ec9d1'
                        deleted: true
                    }
                    'module-workplace-service-delivery': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: '07aed98c66a3450aaf6b4821acae9736'
                    }
                    'module-wsd': {
                        table: 'x_snc_pmem_taxonomy_module'
                        id: 'd93ab90922ed4cffaf559dbe8074709c'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'cbb18d420dd04c9cb5df11417ba43892'
                    }
                    'recount-duplicates': {
                        table: 'sys_script'
                        id: 'd789289b542f4ee3b4d6c0d03f85bb41'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '00e3b7e5a0b247e5b5c22c07efa1f971'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'process'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '02df60fa7cb24f12896050e55f82c1a5'
                        key: {
                            name: 'x_snc_pmem.curator'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0384f9d96e5343ba95f40368fb8c8489'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'type'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '038643622d614b83b7617c4ec30126ed'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'retro_session'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '043befca1f864e27a51fff0d0cf4c9ca'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0460c5ab36834e1c84084353871f2f1c'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            caption: 'What retrieval returned'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04d4dc640f604d70ae6bd80189de6b09'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '04eee2d71dae4442873d540ccdb3f1e1'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'results_returned'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '0600e132bcb34746b7c5d188df72267c'
                        key: {
                            category: 'x_snc_pmem_field_note'
                            prefix: 'FN'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0769f1e7445245c5aa9b3b03c4bfea5a'
                        key: {
                            list_id: {
                                id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'gap_category'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '07a1403a759a4433a4623cbbf697968e'
                        key: {
                            list_id: {
                                id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'project'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09316dc9408d40bb873699a971f2e09d'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0aa5545a29284b0691b3e3cde0bb4607'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'meeting_date'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0b48b82e706f43e2bb15cc1b999f5426'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0b7e70069ad04e0ba73c5d727c6e1656'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'client'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0de06fd1667742eda3ced200305d52b9'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0de9b4b9e7974c8dae250542ad063fda'
                        key: {
                            sys_security_acl: '8e0964d6fc2345929a55a3610430b72f'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ded21a4df414e14be95b2f24836094d'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'what_we_tried'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0e387944d4804285a728051f5031ec33'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'recurrence_count'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0e968c667ed146be94d9bf0fbc8cac65'
                        key: {
                            sys_security_acl: '52d0f926e84f4eeaa2ee8d94c8986db7'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ea175ac6c3b4e0da13292ce3e38e0be'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ec5846ace44486886273c2ecf43dcf0'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'platform_limitation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ec7aa1e09c34ac38277ad664e56ff7a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                            value: 'months'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0f253851d5344fa793c7a651c15f4420'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0f278b5da56c4bde872ee9ddf345a8c9'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f39817c867c4442b36717899e8b6c8b'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'asked_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f4ff6a454b9433f80ebc0cddc1e1c9c'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'estimation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '11b7bac3688e43dab25e56efd374b070'
                        deleted: true
                        key: {
                            sys_ui_form: {
                                id: 'c0913e13942d48a7a0d6fe6fe0e5c885'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '12617f3500a34a7583590499565dd1df'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '126b0efa54124f4ba7e7d1d3da79ae2b'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'module'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1320ee14892d430b937cd856b348b023'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                            value: 'in_review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '14264b872a394d03b91dfe8f6f949bd1'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '15282ebe3f3d40a986e70f6f2e2e129c'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '15e06825f65844f7a74d255140d02143'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '163c90715de24f48879f8aabf6a635eb'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                            value: 'seed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1712a8bd370047eabd40ea7d5c6b1a42'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'question_text'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '18a69638a1a541faaedc810c091b5ecf'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'classification'
                            value: 'restricted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19f8bdf95b47434f98468f38a3ae19c7'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'duplicate_of'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1a988cf0148448aeb808b9619757002f'
                        key: {
                            sys_ui_form: {
                                id: 'e5dd2356771e4d5581d142082cce2df3'
                                key: {
                                    name: 'x_snc_pmem_taxonomy_module'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ba8fb7a51e09474b9dcae6819c55c156'
                                key: {
                                    name: 'x_snc_pmem_taxonomy_module'
                                    caption: 'Module'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ed99ec564034a6bbe1cc75fbb41dff3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'facilitator'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1efc0fb871f3449c8a303bd383c2e38a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                            value: 'published'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ffa7602a31d47cfafe0d6946f0acd07'
                        key: {
                            sys_ui_section: {
                                id: 'ddafb7f0add949058b51b9baddf1ca6d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'converted_to_note'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '203ea7b6a16b491ab9930af3d717e160'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'budget'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '220fa6d5ac78477b9ff33e5c9193cb5b'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                            value: 'out_of_scope'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '222a9772a6034711b108a9d59d88f95f'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '22cc218c5abe4887a2c79ee008d0595d'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            caption: 'The question'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22d485448521403bb48f0104b55fb490'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'asked_at'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '233afb55adea48f49d124d011259a9f4'
                        key: {
                            sys_ui_form: {
                                id: '8cde5ed52cec482b9291429beec15065'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '332e2504e8bc45da82c9b56b9682f643'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Where the project stood'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '23b77bdd340f461ca7e8f97f37de3860'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '248af20b82054003ae05ed2821ae661c'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            caption: 'The lesson'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '24cf8fff6594432da3e8d4960e503d2b'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '259af1dc88514933bdf32c0b04a1b3ee'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '268daa24fc7d45019beaa609aeec30e1'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'client'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '26e42dda03e74c99a49488e6ffe46d30'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'integration'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2a3486be470d4283890a4c1c56e24cbf'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reusable_asset_link'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2a7d65d149c248258f682a78dbc1ca4f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'facets_used'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2afdc9959d3649668f359e8e7b6aa6dc'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'test'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c601bb22443490d86d83c1876eed8c7'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'facets_used'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '2c613e6667f146c4a4568fdd1f23d55d'
                        key: {
                            name: 'x_snc_pmem_field_note'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dbe3e721f834da5befaa6892a6da0e2'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'resources'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2de234d2a57b47de9458538791352b3c'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2f66303f8b5d48839989fc1c7da32f0a'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'asked_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fe0eedf18124c5bab2a457b51cf7296'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'duplicate_of'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3062ed8cb8644d14973eb54410887981'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'what_we_tried'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3121598212754d22be18add29588bed9'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'resolution'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '313b75fde0844da99588b8b2c5087b42'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'budget'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3266243624df499f85be92a252de8bfa'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'client'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '328c60e6c241435cbddb5010ea46633e'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'data_migration'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '332e2504e8bc45da82c9b56b9682f643'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            caption: 'Where the project stood'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3381a73b223046ada3f98c00d1aecdec'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'optimization'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '33c9143deff9431ea0e26b4634944957'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '343f5d3c416743e5960cd0a7d4faf631'
                        key: {
                            name: 'x_snc_pmem_question_log'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '350524b403bc4862b821b2172eb13982'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'do_differently'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '351b7fd3ffa64faf8cf89df82507e69d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '45b444f966084a20b528edb71a6014a7'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'What the team said'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'budget'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '35388b3d36264b8b968a4cad6f249f07'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                            value: 'anti_pattern'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '35a6e9ba063b44809cee7368981d2488'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '35f271de71b04bd8b61ea3b0880455b4'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '37366e36feef487f966f95f204bf6553'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '37488fa1444a441d9f0c96bdd3621f90'
                        key: {
                            sys_security_acl: '3e4f13b601974085903227117e266941'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '375675df784f4980a9da54ee43c668df'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'hypercare'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '37976368eff74851924a7744abed353d'
                        key: {
                            role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                            contains: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '384f7797108745308d2e2b0fa6b326ab'
                        deleted: true
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            value: 'vancouver'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '38a1adf8415e423f989126c2344ea3f7'
                        key: {
                            sys_ui_form: {
                                id: '23b77bdd340f461ca7e8f97f37de3860'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '38fb97213f81461cb292c3c0bd5aefa1'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'results_returned'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39e90c1d3b2548b39bb872407f1c09a1'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'classification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39fae87be3794afc9153d9e4e5d21582'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'answered'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3abc9138d6ee4ab3998b8c4ae2a26b6c'
                        key: {
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3c7b71723efc4a0db61d532e7a336277'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'project'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3d6918563fb34331bd2e7046effff201'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3d757c1ae78543eaa3e18c6e32e5358f'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                            value: 'interview'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3e8fb011ae234bedb64e6fe22ab1713b'
                        key: {
                            list_id: {
                                id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'facilitator'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3fdba5754d844bbab1e2c6c39e493123'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            value: 'washington'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4022e2ff51074c40992be24ebd089792'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                            value: 'roadmap_signal'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '42e176d7570a4c568fab525349917fc5'
                        deleted: true
                        key: {
                            list_id: {
                                id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'asked_by'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4351bb3be85a4b129439a0d54ca183de'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'what_we_tried'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '438599971ad74c0f8cfcdc555e24acec'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '43a59251836441ea91e415c9a35a9c0c'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'project'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43e98b80cb96430aa48fe6cc457c1e16'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '45b444f966084a20b528edb71a6014a7'
                        deleted: true
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            caption: 'What the team said'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '45bfb509eceb4d6ca262fb2d97b74811'
                        deleted: true
                        key: {
                            sys_ui_form: {
                                id: '8cde5ed52cec482b9291429beec15065'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '468495ca0c65440f9b06acb719ae5176'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'sprint'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '46a5bd1974d74c41b0ecb5bcb293e859'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'data'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '491872bf796146aeaa440bafe1578a08'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '497f373cf01248a6b7c2d82cd4694ddd'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            caption: 'Governance'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '49f7e89987d9428d8ab2ad63fa2d87e3'
                        key: {
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'asked_by'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4c0f11225174442796c49ba28ce16f02'
                        key: {
                            sys_security_acl: '29bd2e7ca05c4260a37350e0582ccf6b'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4e0428d89f1b4233b15dd0ca9b4d66b3'
                        key: {
                            sys_ui_section: {
                                id: 'ba8fb7a51e09474b9dcae6819c55c156'
                                key: {
                                    name: 'x_snc_pmem_taxonomy_module'
                                    caption: 'Module'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e5d35095c10484bb9d915ab69a32f20'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'meeting_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ef2577bc9ea4bdbbb05b9d56667c242'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'asked_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ef3ac130efe468eabb3beeda95bdd4d'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'facets_used'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '50429580b4064177be9b761acdb187f8'
                        key: {
                            sys_ui_form: {
                                id: 'c0913e13942d48a7a0d6fe6fe0e5c885'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ddafb7f0add949058b51b9baddf1ca6d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5150a473bd2b468bba3502f3f09d89d9'
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'constraint'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5175acd92ee247728ae082a4e45b4da2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '51de117a03914ae789b00e7e63be4fab'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'asked_by'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '540cd44d12d742a9bc8d6b69e47ceaf1'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'client'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '542e5eba685c4ee8ab82b78c043a3fc2'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'classification'
                            value: 'internal_practice'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '550ddd20ec844f3b83a7947a3e13a39a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '551be3109433427e8d56331f5aaa0463'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'converted_to_note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '552eab46245d4677a71a9fc7aa765a55'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ask_me_about'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55907bcf98ed445da0795273fdd27cfa'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'mid_server'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '57ce9975b1f54c4fbd6e7535af96052f'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5826606c32644fd88b208e33cbe819b3'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                            value: 'play'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '58e27a32ca9b4d61bec0591c0a1172b7'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '593bf8759762476f91353f6db0dd65c8'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59f248eb367a46e9ae827b4e1b8f058b'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'answered'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5a27c89d30514a72b442cf88792ce63d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '45b444f966084a20b528edb71a6014a7'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'What the team said'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resources'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5aeaecc9cd8540e0a84675988b8d5b34'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5bf2bca5dda04390a14a04ac1addd08b'
                        key: {
                            sys_security_acl: 'a360dc1934a34979bb254e0b4290dc20'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c19f5676faf4e39af83d3314891ee12'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'deck_link'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '5d125a774031404fb36dfc845acef32c'
                        key: {
                            sys_ui_form: {
                                id: '23b77bdd340f461ca7e8f97f37de3860'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5e958db5e8f8410c9828f223d311ddd8'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f8f1d093dee47218841bd11d1c12a4f'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '615f468e57b741db89767ea651f4bb46'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6263909ada89481abd7019fcae156634'
                        key: {
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '64c0b3c8c85141e3841359379394b55c'
                        key: {
                            sys_security_acl: '0984e172e8dc4eb39b3481716290970f'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '650524cad51d49d186e44b2cfd25ffa7'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            caption: 'Classification'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6594cb20114d4948bda65ea830ec2a0e'
                        key: {
                            sys_security_acl: '8fdbbdba4c414876b4613992fb78c74a'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '66da887965c144dc8a8566e406743c91'
                        key: {
                            sys_security_acl: 'a523a66cd82845e19cd1b13063d007ae'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '69c318725ed8457787c252f643081bf4'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'stakeholder'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a349ae3ccc84529ba82fec2d36cb967'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'build'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6a7075cd72a24c5c913edbb46ede0fdf'
                        key: {
                            list_id: {
                                id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'client'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ac828e298de47788fb06ba1d5019448'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'do_differently'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6b1e180d87824836a44257c1a8fc641d'
                        key: {
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b5813736076479dbef6edc4bb4f06ab'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'question_text'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6c53e8e56e6e4bbb87a7bcc4c065289a'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'sprint'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6c59756a6f754480a011e36d7ff37494'
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'do_differently'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6d2e372efd984d55b77396826da7fa22'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'ih_spoke'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6d41720929ec4dfe9bc44f82c2651bd0'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'file_sftp'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ec9df5abc294acba9d31a9325f14980'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'classification'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6f117cc18b514580b4636fc3ace93a4e'
                        key: {
                            name: 'x_snc_pmem.contributor'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6f55c39f35f14aed94cd7cc9502d487e'
                        key: {
                            list_id: {
                                id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'question_text'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '6f99470dbe1f42eebd94533275702877'
                        key: {
                            sys_ui_form: {
                                id: '8cde5ed52cec482b9291429beec15065'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71c48663176a43fd914adc9677ccf251'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'release_family'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '720d0c952efa4258a0258a928c3d34b1'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'ask_me_about'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7220cd9657564e80bc9d25fd37b09d9b'
                        key: {
                            list_id: {
                                id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'results_returned'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '73558f5bf6814d08be45c17f307a62cc'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'requirements'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7356812e7d7f4d96b7d926a9a737ea9a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                            value: 'weeks'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74765e754ba945bdb4ef067939ce243b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'integration'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74ae2688e9694bc0ae125a9c7cfa24b6'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'test_coverage'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '7519faa0b21642f0a9cf14c87651e5a4'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            caption: 'What happened'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '752b1de9a58a4c9a996b2e9237fc347f'
                        key: {
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '766801f6c70a4f279be2bb4c6b77ed11'
                        key: {
                            sys_security_acl: 'b85fa9086f38481fb62794488fc65439'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '768d84b0a5e440d884afd0474666b747'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'roadmap_signal'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '76988d1d4e144e35bca0bc2f628e5196'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'asked_by'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '770b5e71800446deacfc264be14dd5a5'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'module'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79759eb1d149445eaacf3f08ac60f10a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79ddeb7c07cd4833962176c00f59ca45'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'converted_to_note'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a04935cd30d4542bc5b3bd21acb7e74'
                        key: {
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'results_returned'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a48eb804f454e7ba332dba917ee562e'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'architecture'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a6761aa65be4513a955a5d242adbab7'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'scope'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a90c74d716b4ff3bc3dcb697dc26347'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'client'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7aa19a2723b44720982206b3d73cb430'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'failure_category'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b5b6daa056440ae9ef4a165bf1b25c1'
                        key: {
                            sys_security_acl: '8d88e06d4ea74280af3eb95eaf43b3b8'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7b76be8f6f47476e8ae61bd278775164'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                            value: 'wrong_facets'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7c16da75c0414a729198c7d75829f591'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '7c54a38633a84f618579c2b554a22c37'
                        key: {
                            category: 'x_snc_pmem_retro_session'
                            prefix: 'RS'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d813a694efe473b9bb063df72bcfe9c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d9d8a72700d4842b0a7a5f758cc3fcf'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'facilitator'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7db36eab34dc4913bc9952571b9684bc'
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resolution'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7dfbb1ca7d4e487b9ca91e60d824ebda'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7f97788bae644972b91bd7a2fc1872ce'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'constraint'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '80147adb68574b6d9a4ba5c029bb2575'
                        key: {
                            sys_security_acl: '8ebcbf7ab3d14c55ab4a198f8b578c36'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '804dd4ea49004e428ffd01e11d758dad'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'data_migration'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '806aa8b082574d1696b1767039c8b87e'
                        key: {
                            sys_security_acl: 'a3872a1fe60343de9da661cf773173bb'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '806c111a757b46f6bcf4442b05d56450'
                        key: {
                            sys_ui_section: {
                                id: '332e2504e8bc45da82c9b56b9682f643'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Where the project stood'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timeline'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '80b9407c13de489fbd009fd731257196'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'impact_band'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '80d1b02cf9054b08ab9c670bd0074618'
                        key: {
                            sys_ui_form: {
                                id: '23b77bdd340f461ca7e8f97f37de3860'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8186566f27eb45da96e55d0082a0c321'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '81b4d95f8dee4942b7a4640d4a45096a'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'attendees'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '826b784171724b2c87dc65f768d90512'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8304f2dda80d46fe9cbd441a377abaf2'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'presales'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '83fa3fa25fd74c05871eabfd5d31d0a2'
                        key: {
                            sys_security_acl: '56f95ae204874ceea574f3e6fd407e15'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8408cb100c7146beab716bed8290b8ee'
                        key: {
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'question_text'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '84331fecedb147039db6c95c519922b1'
                        deleted: false
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'recurrence_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85655c9c45444b5288f67f8bcaa662cd'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'timeline'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '861fda46eb9140698f08a84c5d4bf4ca'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'design'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86bc77fa10d04be5a5325b7d2ba38239'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'client'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '87a66050a17041f5aa5df065d5d9b114'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'origin_phase'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '889ced336cac43ddbbb92f2ea3108d5d'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                            value: 'escalation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88d7e9edd84345aa825bf6e1e56c8e4a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'reusable_asset_link'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '89798cecd3e34f0cace6eeee4d99c8bc'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resolution'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89d4810acb604f7daf679a973f27bcab'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'security'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8ab9ea5ba4294b2298563bad46fb8610'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8ca57e49f1684a258d6abfc97986bbe0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'gap_category'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '8cde5ed52cec482b9291429beec15065'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8d908bb0045444399f0c9e1538cc35d3'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'performance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8de3271505cb4866a8ea7151284057d5'
                        key: {
                            sys_ui_section: {
                                id: 'ba8fb7a51e09474b9dcae6819c55c156'
                                key: {
                                    name: 'x_snc_pmem_taxonomy_module'
                                    caption: 'Module'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ed77f8d49b14d31b0c760ae1f841457'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8f5220899df44cd4b09df67be9f83270'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'project'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '90c7b3b5aadf4b74b71acf848a69e6fd'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '91c3757533cf4238a27c8fa0ca97a400'
                        deleted: true
                        key: {
                            sys_security_acl: 'b85fa9086f38481fb62794488fc65439'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91f0be600f7242639fd92746e1bc14a0'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'classification'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '954401ccbbb64ab8a98ceed13bb2c9a0'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '963fcaaf8be3486193fbe6da1a2f219b'
                        key: {
                            name: 'x_snc_pmem.reader'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '968b6b3180de48f78b0a3238b6ca17ae'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                            value: 'retro'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '971552ee20434c518423a6c113a69c3f'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'retro_session'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '97ef6ca903424e909f96502aa07d2589'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9a3db39e82204f74bbb212346a7c1b9f'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'design'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9acad317832e4bacbcaccf29f5d7c801'
                        key: {
                            sys_ui_section: {
                                id: 'ddafb7f0add949058b51b9baddf1ca6d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Triage'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'gap_category'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9b57e262ead04550b9c2bbbbdb6dd24b'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9b75da26fe8d438f99d0d111aaa41888'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                            value: 'problem_solution'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c11b0ee6d6c4281993538ea3d4a1a0a'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'facilitator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9c1dcffa1e394ec298b9964c79111eb4'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ecb0034451a4aad860087c53593d2cb'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'project'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f20e6076cc74be1adc1174804ec6788'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f3c2c4b7aa745968e4a11b687e72b19'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9fa0b818cd54432290aa1d2b664b717b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'module'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a00bf4e74d5540f993ed8beb8f8ed539'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a039393580dc4e64a41491c3f53e5447'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'business_value'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a0df1505f67a435e8ce1cbc717c8ce31'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'attendees'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a22981f456294ce699347a6aff6839bd'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deck_link'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a25ff88489814a428e257f2b8d804361'
                        key: {
                            sys_ui_section: {
                                id: '332e2504e8bc45da82c9b56b9682f643'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Where the project stood'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'budget'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3ff77bed50f42fe906de74f3309c1bf'
                        key: {
                            sys_security_acl: 'e32eccd8963840b6a3e2f5626fc79e81'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a44024eae7fa461f83eb5f053958ba31'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a47b7a48d162491399dbfb0f0d3ceb6e'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'roadmap_signal'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a59d38ad8efa46bfa1b6ab1e4e30e89a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'constraint'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6629fbfaec84982939cdb709840ddd8'
                        key: {
                            sys_ui_section: {
                                id: '332e2504e8bc45da82c9b56b9682f643'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Where the project stood'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scope'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a79b58db03f24bac824f790c5fd95144'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a7d16887fca54c0ea599f0165cd46ca3'
                        key: {
                            list_id: {
                                id: '438599971ad74c0f8cfcdc555e24acec'
                                key: {
                                    name: 'x_snc_pmem_taxonomy_module'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'aba8be6d085a422eacabda77312a943c'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ad2430f89eb94e639ba852a3b8a3b13f'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ae0598c2c6734b1980b61e65553561f8'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'facilitator'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ae8d3cf79ea24f27b6a28f4d698796c8'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'hypercare'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b02e49e81c32418384434419d5153c90'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b1c3697507cc4811a629fbb5b63d0fd1'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'event_webhook'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b1e9b511c9374da5bc00d05b4e4010c4'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            value: 'australia'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2156c46350549c6a28ad905f90998e7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'answered'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b221d6e318fe4abd9577d810e6d419cf'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                            value: 'ad_hoc'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b33071f5b12246db9bcd6b276746d4b2'
                        key: {
                            sys_security_acl: '2a0de2d48f4e45cca845250fd8b21d1c'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3867013eb454a899cda29356f9d728b'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b467cd3f853b4d38b1cf3e3884e58414'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'constraint'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b4dea994d2724b8bb36cd1f7def2fe2e'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'upgrade'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b576e031585f478e854c766e7c0b4bd4'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b5d1cba0f4c841cd8b736aada760023d'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b65304a19bcb476a80819fdce1adb7a2'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b691918765dd44e08e038593fa64f7bd'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'build'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b729dbee04fd464cbfb44b7162a17211'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b7447c77e17b414b985323861ab592ce'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'classification'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b8041c2745564074bc5bb8434775822a'
                        key: {
                            sys_security_acl: '24622f7a12824559a2e46fe2baddef7b'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b8166f8c4a604d73bc068bb727e6706b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'golive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ba495396cfbb4c5cbf7fb91178001b3c'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'ask_me_about'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ba8fb7a51e09474b9dcae6819c55c156'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            caption: 'Module'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bae03d2ed6dd4382b74af4e119fdef79'
                        deleted: true
                        key: {
                            sys_security_acl: '2a0de2d48f4e45cca845250fd8b21d1c'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bbb5145a80de4399bb012fda149a676c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'do_differently'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'bc7b27f802ce41e5a68a39b9d492bc3c'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd0a9d24c448421192c3da74317d72a6'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bd6a8add67e146719efe493dfc05622e'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'optimization'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bd78cdb5e2e240d2b5984f23a7c08c38'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                            value: 'hours'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bd8f50841ce544479af925323040200f'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bdaa8a94712849d4bc472f56f7671941'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                            value: 'too_thin'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'be3f38fccc624ef4b9f5fca280fd660a'
                        key: {
                            role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                            contains: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf39d8bc38c34f9ab075dea52505f62f'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bf7d758c276540b18f46b9ca2ae565a8'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            caption: 'The engagement'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bfada62e30fe498abbaea8d6c49a4b8c'
                        key: {
                            list_id: {
                                id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'answered'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c01d64deafd249c3b3def366b8d7355b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            value: 'zurich'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'c0913e13942d48a7a0d6fe6fe0e5c885'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c174d73b61ad402c88c804e318395dbb'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sprint'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c20b39a08bd44747b22e8d89dd8c3b0c'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'attendees'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c22274b838784b70ad92e6eca7316f25'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c428e83919664da0b38324f5d02b39e6'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c59ded96ccb6457c96a08b100c6cbc8a'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'retro_session'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'c5ba3df3fe6f4b7490dde547317ec58b'
                        key: {
                            sys_ui_form: {
                                id: 'c0913e13942d48a7a0d6fe6fe0e5c885'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7333273467246088a404531f600e666'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'meeting_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7792b7530514bde9b41f616b841101f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'results_returned'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c7cfb45d668a4b19b66171e863704230'
                        key: {
                            list_id: {
                                id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sprint'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'c8373432235944f1a668fd879f9b34a0'
                        key: {
                            sys_ui_form: {
                                id: '8cde5ed52cec482b9291429beec15065'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c87a655ffced4e2abcabddc185c6d2ad'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'narrative'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c87bc53842384f07b3e4f6c521252d7c'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8a1d018d00741d78663b9f00c1dccb9'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'timeline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c8b2df32daac432d8b087b69d91b5b10'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c8fafcba71924183aea5010f18c354d9'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'soap'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c990a53fa2f344e4ab2698fa031d6d61'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'question_text'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ca0498b3ecc14ad7be553c0e048d1fbe'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'upgrade'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca205473b9e34b728b6a0dbaa9b968dc'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'detected_phase'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca9e6549d0554d1f9948f3e98307aa3a'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'caa2a18ee97048c88e79656f2688b056'
                        key: {
                            sys_ui_form: {
                                id: '23b77bdd340f461ca7e8f97f37de3860'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cc26c1a56eb941e0bdb3d705969f5e6d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '45b444f966084a20b528edb71a6014a7'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'What the team said'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scope'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cd5456da9c504659ab0b045b6d3035c7'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'integration'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ce8f6fedd14a4fa7a67dad1e2520139d'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'ask_me_about'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cefc576f6a5646668a5ccdd736f0e89b'
                        key: {
                            sys_ui_section: {
                                id: '650524cad51d49d186e44b2cfd25ffa7'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Classification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'integration_type'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd0508cdf08984dbbaaf1573e0b403966'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'rest'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd152f2f476344d7bab494ad7a4730963'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'recurrence_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd1acefa5bd364d9aaa3d9b18113c2687'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'reusable_asset_link'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd1b6bf4582f7403791d2d78f49ce5eae'
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'symptom'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd1c7db5cdddd47b98e427e35aaf66718'
                        key: {
                            name: 'x_snc_pmem_field_note'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd26ecc3d7d504fc1bec22e06533f8f79'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'client'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd2a3271ffd6f4fa79639cc237db0cece'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            caption: 'The meeting'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd3a1f27bac8b4b839a9a73c543bc2ebf'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd40f4e1c457d459ab948958cd587851d'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duplicate_of'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd464e4f8b4c04b6eab8dba16415c1803'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'state'
                            value: 'needs_update'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd5181322853b46dda307a4f994a970b1'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'test'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5ec18c5a3fd48269e06ec5fba7198e3'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd62ca10ac8b84e34a3c4239c85ca6565'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'symptom'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd6a0ceb6f32a400383622d1e673d9a1b'
                        key: {
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'answered'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd74727fa215148189cbacdbfb43affc4'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            value: 'yokohama'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd7a27dfab1d34cdabd9045717c7f2b08'
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reusable_asset_link'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd8533069aac24b6db3c89b6835a775ea'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9315f18b683433aa52694bd4fa09ee3'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'failure_category'
                            value: 'upgrade_impact'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd982a2ec8a334235b7ea782084fc4894'
                        key: {
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da893545edc24591bad8f894c847f0bf'
                        key: {
                            sys_ui_section: {
                                id: 'bf7d758c276540b18f46b9ca2ae565a8'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The engagement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sprint'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dabdf6e8f14d40189f491e9bf8051570'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'business_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'db7ef1d05571480cbb5f5462cb6d21af'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'narrative'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                        deleted: true
                        key: {
                            name: 'x_snc_pmem_question_log'
                            caption: 'Question'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dc928eed9f9247349a5e004d4ae7138c'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ddafb7f0add949058b51b9baddf1ca6d'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            caption: 'Triage'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'deb0bbdc8df74176a9fc6c29826561a7'
                        key: {
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ded8457e5b934e0c81028ac70cdfc23b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'resolution'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'def9d6b029cf4753829b617db995309e'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'resources'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df1c267733e84c5bb794c1534fbd638c'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e0a06241926a43d39c8845c85322dc85'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'scope'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e11521b4d1824a9eb1c367763995ab97'
                        key: {
                            list_id: {
                                id: '3d9d8a82e3054216b177ed3ec3f3a77d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'asked_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e147174e3a92496ab930471b45ef61f1'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                            value: 'presales'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e1487690402f4126adc1d444c8f865b4'
                        key: {
                            sys_security_acl: '2801d95af64a4a03a456b7a1dd262fcb'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e16eabe1bf05443ba7683326264c127a'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e198355cdb834e4585b17558637cdea9'
                        key: {
                            name: 'x_snc_pmem_question_log'
                            element: 'gap_category'
                            value: 'no_coverage'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1e6fa2434ce40589c64b7c76dbcc48b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'impact_band'
                            value: 'days'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e2d6c6e6068240ad93f744f0f1aefa3a'
                        key: {
                            sys_ui_form: {
                                id: 'c0913e13942d48a7a0d6fe6fe0e5c885'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e305f8516e3e4cc7a9168855cb00976e'
                        key: {
                            sys_security_acl: '0f7bc79dc9ff459eadf4a7f165df8e46'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e32634582b8d40eaa004c16da75b8291'
                        key: {
                            sys_security_acl: 'af072a223b5d44c599826be44dc3d25a'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3bbd34edd25476e9f099c91469bdcbc'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e408ad8b1f8e4f05b5758630a450233a'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'deck_link'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e522730334784926b281acbec86bf990'
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'narrative'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e529352b2e05480ca96be569f56d09f7'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e53cb321dd4744fb9ac0153e0cc889df'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '497f373cf01248a6b7c2d82cd4694ddd'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'Governance'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'e5dd2356771e4d5581d142082cce2df3'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6b2ed99df01463ca7c6766acf436253'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '45b444f966084a20b528edb71a6014a7'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'What the team said'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timeline'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6c67c0205f24b28b2b7c7087615c90e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f6a316a8096c4bddb51bc628d50aea9c'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6d1bbb338e94c6e8f81b925a02de144'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'module'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e6fd883f98244a2ca031b378880a1d21'
                        key: {
                            name: 'x_snc_pmem_question_log'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e79c2c6167fa40fe96c96e517ded38f8'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'roadmap_signal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e8b3e580103a4e98ba611dec71579c50'
                        key: {
                            sys_security_acl: 'e0e898e4732d4f2cb0d068c459d9a324'
                            sys_user_role: {
                                id: '6f117cc18b514580b4636fc3ace93a4e'
                                key: {
                                    name: 'x_snc_pmem.contributor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e95cc897161547098cf99042f1fd3d1b'
                        key: {
                            list_id: {
                                id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e9a194b7cb9546e0906d4e1c3495a1dd'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                            value: 'golive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e9a3f142b0a74de8ae3132a7400bc78e'
                        key: {
                            sys_ui_section: {
                                id: '0460c5ab36834e1c84084353871f2f1c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'What retrieval returned'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'facets_used'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eb8a1bd2f3214fcab3c90d38b7c9defc'
                        key: {
                            sys_security_acl: 'f32446c1a1ce45bb8caee2271dc0309e'
                            sys_user_role: {
                                id: '963fcaaf8be3486193fbe6da1a2f219b'
                                key: {
                                    name: 'x_snc_pmem.reader'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebc1553f81164e20a8d6a2f729254d1d'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ebfaf4f4c8c342e5b6a7de4757651867'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            value: 'ldap_sso'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'efe006dd5c584fd1b561ef4da29db2f6'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f045d14230664dba8c6c87972ed518cb'
                        key: {
                            sys_ui_section: {
                                id: '248af20b82054003ae05ed2821ae661c'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'The lesson'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f127076fad4d4cf294e058e2f9a64863'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '45b444f966084a20b528edb71a6014a7'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'What the team said'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_value'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f2f81a534a9b4205883fdcb7c4ab4026'
                        key: {
                            list_id: {
                                id: '438599971ad74c0f8cfcdc555e24acec'
                                key: {
                                    name: 'x_snc_pmem_taxonomy_module'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f3056e797f874d7cac202e6f5c84b99f'
                        key: {
                            name: 'x_snc_pmem_taxonomy_module'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f412c049893f4829bc43766195973d99'
                        key: {
                            list_id: {
                                id: '37366e36feef487f966f95f204bf6553'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f543324fbf6b46ba95a491b14851f076'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'integration_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f5e22d87759c4e7d9afa97ec534b1e10'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'origin_phase'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f62d856bc81e4fa2a8565086facaffaf'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'dc48e7610cb34c34b5d1778ccf4d619c'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'Question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'converted_to_note'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f644cbe9cc1e41dfafb66f57c4be5c43'
                        key: {
                            sys_security_acl: '0b9d67bbabd946a08ad29e6ea5bd982e'
                            sys_user_role: {
                                id: '02df60fa7cb24f12896050e55f82c1a5'
                                key: {
                                    name: 'x_snc_pmem.curator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f6a316a8096c4bddb51bc628d50aea9c'
                        deleted: true
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            caption: 'Session'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f6adfba0c87a4a0eb32247a4e8d54648'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'meeting_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7c34d76dcd546bd84337fc67280b5bf'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'attendees'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'f7db43b4d6df4c15b6408e50a3938ad9'
                        deleted: true
                        key: {
                            sys_ui_form: {
                                id: '8cde5ed52cec482b9291429beec15065'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '45b444f966084a20b528edb71a6014a7'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'What the team said'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'faa556fe56c549fcbc0076ec8fa44287'
                        key: {
                            list_id: {
                                id: 'b54fbd0e8ef84f07b49b82caf7fabe8d'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'meeting_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fb171c6cc0b147d59ce5260f457cb309'
                        key: {
                            sys_ui_section: {
                                id: '332e2504e8bc45da82c9b56b9682f643'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Where the project stood'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'resources'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb6ae7aaf7d5486cb8a259076f59765b'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'recurrence_count'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fbb8dbc670ee469ba2b86ceb76931a30'
                        key: {
                            sys_ui_section: {
                                id: '332e2504e8bc45da82c9b56b9682f643'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'Where the project stood'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_value'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'fcdeefcb41e24f8580443270b5c193d0'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'detected_phase'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd30e273a5a04a9c8a7203f27e3c62c3'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'symptom'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fddeaaa914b842c489ce5624455c0b51'
                        key: {
                            sys_ui_section: {
                                id: '7519faa0b21642f0a9cf14c87651e5a4'
                                key: {
                                    name: 'x_snc_pmem_field_note'
                                    caption: 'What happened'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'what_we_tried'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff1e4db2ca9243b7aa8ee2caa84740c3'
                        key: {
                            name: 'x_snc_pmem_field_note'
                            element: 'release_family'
                            value: 'xanadu'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff2a0cb789fe48ddb5d6bd032171624b'
                        key: {
                            sys_ui_section: {
                                id: '22cc218c5abe4887a2c79ee008d0595d'
                                key: {
                                    name: 'x_snc_pmem_question_log'
                                    caption: 'The question'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'asked_at'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ffb11ab1beee4338af03dc11c53a3ad2'
                        key: {
                            sys_ui_section: {
                                id: 'd2a3271ffd6f4fa79639cc237db0cece'
                                key: {
                                    name: 'x_snc_pmem_retro_session'
                                    caption: 'The meeting'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'deck_link'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fffa0893e3b94419a847ecf6f953b3d8'
                        key: {
                            name: 'x_snc_pmem_retro_session'
                            element: 'number'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
