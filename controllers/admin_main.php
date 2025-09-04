
<?php
/**
 * Blestris admin_main controller
 *
 * @link https://www.blesta.com Phillips Data, Inc.
 */
class AdminMain extends BlestrisController
{
    /**
     * Setup
     */
    public function preAction()
    {
        parent::preAction();

        $this->structure->set('page_title', Language::_('AdminMain.index.page_title', true));
    }

    /**
     * Returns the view for a list of extensions
     */
    public function index()
    {
////        // This statement used to load a model from the plugin to this
////        // object making it accessible via $this->BlestrisObjects
////        $this->uses(['Blestris.BlestrisObjects']);
////
////        // Set current page of results
////        $page = (isset($this->get[1]) ? (int) $this->get[1] : 1);
////        $sort = (isset($this->get['sort']) ? $this->get['sort'] : 'date_updated');
////        $order = (isset($this->get['order']) ? $this->get['order'] : 'desc');
////
////        $objects = $this->BlestrisObjects->getList(
////            ['company_id' => Configure::get('Blesta.company_id')],
////            $page, [$sort => $order]
////        );
////        $total_results = $this->BlestrisObjects->getListCount(['company_id' => Configure::get('Blesta.company_id')]);
////
////        $this->set('objects', $objects);
////        $this->set('sort', $sort);
////        $this->set('order', $order);
////        $this->set('negate_order', ($order == 'asc' ? 'desc' : 'asc'));
////
////        // Overwrite default pagination settings
////        $settings = array_merge(
////            Configure::get('Blesta.pagination'),
////            [
////                'total_results' => $total_results,
////                'uri' => $this->base_uri . 'plugin/blestris/admin_main/index/[p]/',
////                'params' => ['sort' => $sort, 'order' => $order],
////            ]
////        );
////        $this->setPagination($this->get, $settings);
////
////        // This helps with sorting list results in a widget.  It lets the page reload via ajax
////        // while only updating the table items and not the whole page
////        return $this->renderAjaxWidgetIfAsync(
////            isset($this->get['sort']) ? true : (isset($this->get[1]) || isset($this->get[0]) ? false : null)
////        );
        return $this->renderAjaxWidgetIfAsync(false);
    }
}
