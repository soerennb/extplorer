<?php
/**
 * Shows what was typed into a password field. Without JavaScript the button stays hidden.
 *
 * @var string $for
 * @var string $show
 * @var string $hide
 */
?>
<button type="button" class="btn btn-outline-secondary" data-password-toggle="<?= esc($for, 'attr') ?>" data-label-show="<?= esc($show, 'attr') ?>" data-label-hide="<?= esc($hide, 'attr') ?>" aria-label="<?= esc($show, 'attr') ?>" aria-pressed="false" hidden><i class="ri-eye-line" aria-hidden="true"></i></button>
