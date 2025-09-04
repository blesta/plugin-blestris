<?php
use Blesta\Core\Util\Events\Common\EventInterface;

/**
 * Blestris plugin handler
 *
 * @link https://www.blesta.com Phillips Data, Inc.
 */
class BlestrisPlugin extends Plugin
{
    public function __construct()
    {
        // Load components required by this plugin
        Loader::loadComponents($this, ['Input', 'Record']);

        Language::loadLang('blestris_plugin', null, dirname(__FILE__) . DS . 'language' . DS);
        $this->loadConfig(dirname(__FILE__) . DS . 'config.json');
    }

    /**
     * Performs any necessary bootstraping actions
     *
     * @param int $plugin_id The ID of the plugin being installed
     */
    public function install($plugin_id)
    {

////        // Fetch all currently-installed languages for this company, for which email templates should be created for
////        $languages = $this->Languages->getAll(Configure::get('Blesta.company_id'));
////
////        // Add all email templates
////        $emails = Configure::get('Blestris.install.emails');
////        foreach ($emails as $email) {
////            $group = $this->EmailGroups->getByAction($email['action']);
////            if ($group) {
////                $group_id = $group->id;
////            } else {
////                $group_id = $this->EmailGroups->add([
////                    'action' => $email['action'],
////                    'type' => $email['type'],
////                    'plugin_dir' => $email['plugin_dir'],
////                    'tags' => $email['tags']
////                ]);
////            }
////
////            // Set from hostname to use that which is configured for the company
////            if (isset(Configure::get('Blesta.company')->hostname)) {
////                $email['from'] = str_replace(
////                    '@mydomain.com',
////                    '@' . Configure::get('Blesta.company')->hostname,
////                    $email['from']
////                );
////            }
////
////            // Add the email template for each language
////            foreach ($languages as $language) {
////                $this->Emails->add([
////                    'email_group_id' => $group_id,
////                    'company_id' => Configure::get('Blesta.company_id'),
////                    'lang' => $language->code,
////                    'from' => $email['from'],
////                    'from_name' => $email['from_name'],
////                    'subject' => $email['subject'],
////                    'text' => $email['text'],
////                    'html' => $email['html']
////                ]);
////            }
////        }
    }

    /**
     * Performs any necessary cleanup actions
     *
     * @param int $plugin_id The ID of the plugin being uninstalled
     * @param bool $last_instance True if $plugin_id is the last instance across
     *  all companies for this plugin, false otherwise
     */
    public function uninstall($plugin_id, $last_instance)
    {
        if ($last_instance) {
            
        }
////
////
////        Loader::loadModels($this, ['Emails', 'EmailGroups']);
////        Configure::load('blestris', dirname(__FILE__) . DS . 'config' . DS);
////
////        $emails = Configure::get('Blestris.install.emails');
////        // Remove emails and email groups as necessary
////        foreach ($emails as $email) {
////            // Fetch the email template created by this plugin
////            $group = $this->EmailGroups->getByAction($email['action']);
////
////            // Delete all emails templates belonging to this plugin's email group and company
////            if ($group) {
////                $this->Emails->deleteAll($group->id, Configure::get('Blesta.company_id'));
////
////                if ($last_instance) {
////                    $this->EmailGroups->delete($group->id);
////                }
////            }
////        }
    }

    /**
     * Returns all actions to be configured for this widget
     * (invoked after install() or upgrade(), overwrites all existing actions)
     *
     * @return array A numerically indexed array containing:
     *  - action The action to register for
     *  - uri The URI to be invoked for the given action
     *  - name The name to represent the action (can be language definition)
     *  - options An array of key/value pair options for the given action
     */
    public function getActions()
    {
        return [
            // Blestris
            [
                'action' => 'widget_staff_home',
                'uri' => 'plugin/blestris/admin_main/index/',
                'name' => 'BlestrisPlugin.widget_staff_home.index',
            ]
        ];
    }
}
