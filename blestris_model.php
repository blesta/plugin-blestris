<?php
/**
 * Blestris Parent Model
 *
 * @link https://www.blesta.com Phillips Data, Inc.
 */
class BlestrisModel extends AppModel
{
    public function __construct()
    {
        parent::__construct();

        // Auto load language for these models
        Language::loadLang([Loader::fromCamelCase(get_class($this))], null, dirname(__FILE__) . DS . 'language' . DS);
    }
}
