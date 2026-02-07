import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, g as addAttribute, m as maybeRenderHead } from '../../chunks/astro/server_dfrDNeDz.mjs';
import 'piccolore';
import { d as db, b as Profile } from '../../chunks/_astro_db_seed_CpxtW3Lg.mjs';
import { $ as $$DashboardLayout } from '../../chunks/DashboardLayout_C49nUhzx.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Profile = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Profile;
  const profile = (await db.select().from(Profile).limit(1))[0];
  const saved = Astro2.url.searchParams.get("saved") === "1";
  const errorParam = Astro2.url.searchParams.get("error");
  const error = errorParam ? decodeURIComponent(errorParam) : "";
  const fallbackAvatar = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20320%20320%22%3E%3Crect%20width%3D%22320%22%20height%3D%22320%22%20rx%3D%2236%22%20fill%3D%22%23CBD5E1%22/%3E%3Ccircle%20cx%3D%22160%22%20cy%3D%22122%22%20r%3D%2248%22%20fill%3D%22%2364748B%22/%3E%3Cpath%20d%3D%22M70%20272c8-42%2043-72%2090-72s82%2030%2090%2072%22%20fill%3D%22%2364748B%22/%3E%3C/svg%3E";
  const rawAvatarValue = profile?.avatarUrl?.trim() ?? "";
  const avatarValue = rawAvatarValue && !rawAvatarValue.toLowerCase().includes("avatar-placeholder") && (rawAvatarValue.startsWith("data:image/") || rawAvatarValue.startsWith("http://") || rawAvatarValue.startsWith("https://")) ? rawAvatarValue : "";
  const avatarPreview = avatarValue || fallbackAvatar;
  return renderTemplate`${renderComponent($$result, "DashboardLayout", $$DashboardLayout, { "title": "Profile" }, { "default": async ($$result2) => renderTemplate(_a || (_a = __template(["", "", '<form action="/api/profile-update" method="POST" enctype="multipart/form-data" class="grid gap-4 md:grid-cols-2"> <div class="md:col-span-2"> <label class="label" for="name">Nama Lengkap</label> <input id="name" class="input" name="name"', ' required> </div> <div> <label class="label" for="headlineId">Headline (ID)</label> <input id="headlineId" class="input" name="headlineId"', ' required> </div> <div> <label class="label" for="headlineEn">Headline (EN)</label> <input id="headlineEn" class="input" name="headlineEn"', ' required> </div> <div class="md:col-span-2"> <label class="label" for="aboutId">About (ID)</label> <textarea id="aboutId" class="input min-h-24" name="aboutId" required>', '</textarea> </div> <div class="md:col-span-2"> <label class="label" for="aboutEn">About (EN)</label> <textarea id="aboutEn" class="input min-h-24" name="aboutEn" required>', '</textarea> </div> <div class="md:col-span-2"> <label class="label" for="avatarFile">Profile Photo</label> <input id="avatarUrl" name="avatarUrl" type="hidden"', '> <div class="rounded-xl border border-slate-200 bg-slate-50 p-4"> <div class="flex flex-wrap items-center gap-4"> <img id="avatarPreview"', ' alt="Avatar preview" class="h-24 w-24 rounded-xl border border-slate-300 object-cover" width="96" height="96"', '> <div class="flex flex-wrap items-center gap-2"> <label for="avatarFile" class="btn-secondary cursor-pointer py-2 text-xs">Upload & Edit</label> <button id="removeAvatar" type="button" class="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-600">\nRemove\n</button> </div> </div> <input id="avatarFile" type="file" accept="image/png,image/jpeg,image/webp" class="hidden"> <p class="mt-3 text-xs text-slate-500">Format: JPG/PNG/WebP, maksimum 5MB. Gunakan cropper untuk atur posisi seperti media sosial.</p> <p id="avatarError" class="mt-2 text-xs font-semibold text-red-600"></p> </div> </div> <div> <label class="label" for="location">Lokasi</label> <input id="location" class="input" name="location"', '> </div> <div> <label class="label" for="email">Email</label> <input id="email" class="input" name="email"', '> </div> <div> <label class="label" for="phone">Phone</label> <input id="phone" class="input" name="phone"', '> </div> <div> <label class="label" for="githubUrl">GitHub URL</label> <input id="githubUrl" class="input" name="githubUrl"', '> </div> <div> <label class="label" for="linkedinUrl">LinkedIn URL</label> <input id="linkedinUrl" class="input" name="linkedinUrl"', '> </div> <div> <label class="label" for="websiteUrl">Website URL</label> <input id="websiteUrl" class="input" name="websiteUrl"', `> </div> <div class="md:col-span-2"> <button class="btn-primary">Simpan Profile</button> </div> </form> <div id="avatarModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 p-4" aria-hidden="true"> <div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"> <h3 class="text-lg font-bold text-slate-900">Edit Profile Photo</h3> <p class="mt-1 text-xs text-slate-500">Drag untuk memindahkan gambar, lalu atur zoom sesuai framing yang diinginkan.</p> <div class="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100"> <canvas id="avatarCanvas" width="320" height="320" class="block h-[320px] w-full touch-none"></canvas> </div> <div class="mt-4"> <label for="avatarZoom" class="label">Zoom</label> <input id="avatarZoom" type="range" min="100" max="400" step="1" value="100" class="w-full"> </div> <div class="mt-4 flex justify-end gap-2"> <button id="avatarCancel" type="button" class="btn-secondary py-2 text-xs">Cancel</button> <button id="avatarApply" type="button" class="btn-primary py-2 text-xs">Apply</button> </div> </div> </div> <script>
    (() => {
      const MAX_SIZE = 5 * 1024 * 1024;
      const CROP_SIZE = 320;
      const OUTPUT_SIZE = 512;

      const fileInput = document.getElementById('avatarFile');
      const hiddenInput = document.getElementById('avatarUrl');
      const previewImage = document.getElementById('avatarPreview');
      const removeButton = document.getElementById('removeAvatar');
      const errorText = document.getElementById('avatarError');

      const modal = document.getElementById('avatarModal');
      const canvas = document.getElementById('avatarCanvas');
      const zoomInput = document.getElementById('avatarZoom');
      const cancelButton = document.getElementById('avatarCancel');
      const applyButton = document.getElementById('avatarApply');

      if (!fileInput || !hiddenInput || !previewImage || !removeButton || !errorText || !modal || !canvas || !zoomInput || !cancelButton || !applyButton) {
        return;
      }

      const context = canvas.getContext('2d');
      if (!context) {
        return;
      }

      let image = null;
      let scale = 1;
      let minScale = 1;
      let offsetX = 0;
      let offsetY = 0;

      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragOriginX = 0;
      let dragOriginY = 0;

      const fallback = previewImage.getAttribute('data-fallback') || '';

      const setError = (message) => {
        errorText.textContent = message;
      };

      const clampOffset = () => {
        if (!image) return;
        const halfWidth = (image.width * scale) / 2;
        const halfHeight = (image.height * scale) / 2;
        const maxOffsetX = Math.max(0, halfWidth - CROP_SIZE / 2);
        const maxOffsetY = Math.max(0, halfHeight - CROP_SIZE / 2);
        offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX));
        offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY));
      };

      const draw = () => {
        context.clearRect(0, 0, CROP_SIZE, CROP_SIZE);
        context.fillStyle = '#dbe4ef';
        context.fillRect(0, 0, CROP_SIZE, CROP_SIZE);

        if (!image) {
          return;
        }

        clampOffset();

        const drawWidth = image.width * scale;
        const drawHeight = image.height * scale;
        const drawX = CROP_SIZE / 2 - drawWidth / 2 + offsetX;
        const drawY = CROP_SIZE / 2 - drawHeight / 2 + offsetY;

        context.drawImage(image, drawX, drawY, drawWidth, drawHeight);

        context.strokeStyle = 'rgba(15,23,42,0.25)';
        context.lineWidth = 1;
        context.strokeRect(0.5, 0.5, CROP_SIZE - 1, CROP_SIZE - 1);
        context.beginPath();
        context.moveTo(CROP_SIZE / 3, 0);
        context.lineTo(CROP_SIZE / 3, CROP_SIZE);
        context.moveTo((CROP_SIZE / 3) * 2, 0);
        context.lineTo((CROP_SIZE / 3) * 2, CROP_SIZE);
        context.moveTo(0, CROP_SIZE / 3);
        context.lineTo(CROP_SIZE, CROP_SIZE / 3);
        context.moveTo(0, (CROP_SIZE / 3) * 2);
        context.lineTo(CROP_SIZE, (CROP_SIZE / 3) * 2);
        context.stroke();
      };

      const openModal = () => {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
      };

      const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        isDragging = false;
      };

      const loadImage = (dataUrl) => {
        const loaded = new Image();
        loaded.onload = () => {
          image = loaded;
          minScale = Math.max(CROP_SIZE / loaded.width, CROP_SIZE / loaded.height);
          scale = minScale;
          offsetX = 0;
          offsetY = 0;
          zoomInput.value = '100';
          openModal();
          draw();
        };
        loaded.src = dataUrl;
      };

      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;

        if (!/^image\\/(png|jpe?g|webp)$/i.test(file.type)) {
          setError('File harus berupa JPG, PNG, atau WebP.');
          fileInput.value = '';
          return;
        }

        if (file.size > MAX_SIZE) {
          setError('Ukuran file maksimal 5MB.');
          fileInput.value = '';
          return;
        }

        setError('');
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            loadImage(reader.result);
          }
        };
        reader.readAsDataURL(file);
      });

      zoomInput.addEventListener('input', () => {
        if (!image) return;
        const zoomRatio = Number(zoomInput.value) / 100;
        scale = minScale * zoomRatio;
        draw();
      });

      canvas.addEventListener('pointerdown', (event) => {
        if (!image) return;
        isDragging = true;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        dragOriginX = offsetX;
        dragOriginY = offsetY;
        canvas.setPointerCapture(event.pointerId);
      });

      canvas.addEventListener('pointermove', (event) => {
        if (!image || !isDragging) return;
        offsetX = dragOriginX + (event.clientX - dragStartX);
        offsetY = dragOriginY + (event.clientY - dragStartY);
        draw();
      });

      const stopDrag = () => {
        isDragging = false;
      };

      canvas.addEventListener('pointerup', stopDrag);
      canvas.addEventListener('pointercancel', stopDrag);
      canvas.addEventListener('pointerleave', stopDrag);

      cancelButton.addEventListener('click', () => {
        closeModal();
        fileInput.value = '';
      });

      applyButton.addEventListener('click', () => {
        if (!image) {
          closeModal();
          return;
        }

        const output = document.createElement('canvas');
        output.width = OUTPUT_SIZE;
        output.height = OUTPUT_SIZE;
        const outputCtx = output.getContext('2d');
        if (!outputCtx) {
          return;
        }

        const ratio = OUTPUT_SIZE / CROP_SIZE;
        const drawWidth = image.width * scale * ratio;
        const drawHeight = image.height * scale * ratio;
        const drawX = (CROP_SIZE / 2 - (image.width * scale) / 2 + offsetX) * ratio;
        const drawY = (CROP_SIZE / 2 - (image.height * scale) / 2 + offsetY) * ratio;

        outputCtx.fillStyle = '#dbe4ef';
        outputCtx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
        outputCtx.drawImage(image, drawX, drawY, drawWidth, drawHeight);

        const result = output.toDataURL('image/webp', 0.86);
        if (result.length > 1_500_000) {
          setError('Hasil crop terlalu besar. Coba turunkan zoom atau gunakan gambar dengan detail lebih rendah.');
          return;
        }

        setError('');
        hiddenInput.value = result;
        previewImage.src = result;

        closeModal();
        fileInput.value = '';
      });

      removeButton.addEventListener('click', () => {
        hiddenInput.value = '';
        previewImage.src = fallback;
        fileInput.value = '';
        setError('');
      });

      modal.addEventListener('click', (event) => {
        if (event.target === modal) {
          closeModal();
        }
      });

      window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
          closeModal();
        }
      });
    })();
  <\/script> `], ["", "", '<form action="/api/profile-update" method="POST" enctype="multipart/form-data" class="grid gap-4 md:grid-cols-2"> <div class="md:col-span-2"> <label class="label" for="name">Nama Lengkap</label> <input id="name" class="input" name="name"', ' required> </div> <div> <label class="label" for="headlineId">Headline (ID)</label> <input id="headlineId" class="input" name="headlineId"', ' required> </div> <div> <label class="label" for="headlineEn">Headline (EN)</label> <input id="headlineEn" class="input" name="headlineEn"', ' required> </div> <div class="md:col-span-2"> <label class="label" for="aboutId">About (ID)</label> <textarea id="aboutId" class="input min-h-24" name="aboutId" required>', '</textarea> </div> <div class="md:col-span-2"> <label class="label" for="aboutEn">About (EN)</label> <textarea id="aboutEn" class="input min-h-24" name="aboutEn" required>', '</textarea> </div> <div class="md:col-span-2"> <label class="label" for="avatarFile">Profile Photo</label> <input id="avatarUrl" name="avatarUrl" type="hidden"', '> <div class="rounded-xl border border-slate-200 bg-slate-50 p-4"> <div class="flex flex-wrap items-center gap-4"> <img id="avatarPreview"', ' alt="Avatar preview" class="h-24 w-24 rounded-xl border border-slate-300 object-cover" width="96" height="96"', '> <div class="flex flex-wrap items-center gap-2"> <label for="avatarFile" class="btn-secondary cursor-pointer py-2 text-xs">Upload & Edit</label> <button id="removeAvatar" type="button" class="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-600">\nRemove\n</button> </div> </div> <input id="avatarFile" type="file" accept="image/png,image/jpeg,image/webp" class="hidden"> <p class="mt-3 text-xs text-slate-500">Format: JPG/PNG/WebP, maksimum 5MB. Gunakan cropper untuk atur posisi seperti media sosial.</p> <p id="avatarError" class="mt-2 text-xs font-semibold text-red-600"></p> </div> </div> <div> <label class="label" for="location">Lokasi</label> <input id="location" class="input" name="location"', '> </div> <div> <label class="label" for="email">Email</label> <input id="email" class="input" name="email"', '> </div> <div> <label class="label" for="phone">Phone</label> <input id="phone" class="input" name="phone"', '> </div> <div> <label class="label" for="githubUrl">GitHub URL</label> <input id="githubUrl" class="input" name="githubUrl"', '> </div> <div> <label class="label" for="linkedinUrl">LinkedIn URL</label> <input id="linkedinUrl" class="input" name="linkedinUrl"', '> </div> <div> <label class="label" for="websiteUrl">Website URL</label> <input id="websiteUrl" class="input" name="websiteUrl"', `> </div> <div class="md:col-span-2"> <button class="btn-primary">Simpan Profile</button> </div> </form> <div id="avatarModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 p-4" aria-hidden="true"> <div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"> <h3 class="text-lg font-bold text-slate-900">Edit Profile Photo</h3> <p class="mt-1 text-xs text-slate-500">Drag untuk memindahkan gambar, lalu atur zoom sesuai framing yang diinginkan.</p> <div class="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100"> <canvas id="avatarCanvas" width="320" height="320" class="block h-[320px] w-full touch-none"></canvas> </div> <div class="mt-4"> <label for="avatarZoom" class="label">Zoom</label> <input id="avatarZoom" type="range" min="100" max="400" step="1" value="100" class="w-full"> </div> <div class="mt-4 flex justify-end gap-2"> <button id="avatarCancel" type="button" class="btn-secondary py-2 text-xs">Cancel</button> <button id="avatarApply" type="button" class="btn-primary py-2 text-xs">Apply</button> </div> </div> </div> <script>
    (() => {
      const MAX_SIZE = 5 * 1024 * 1024;
      const CROP_SIZE = 320;
      const OUTPUT_SIZE = 512;

      const fileInput = document.getElementById('avatarFile');
      const hiddenInput = document.getElementById('avatarUrl');
      const previewImage = document.getElementById('avatarPreview');
      const removeButton = document.getElementById('removeAvatar');
      const errorText = document.getElementById('avatarError');

      const modal = document.getElementById('avatarModal');
      const canvas = document.getElementById('avatarCanvas');
      const zoomInput = document.getElementById('avatarZoom');
      const cancelButton = document.getElementById('avatarCancel');
      const applyButton = document.getElementById('avatarApply');

      if (!fileInput || !hiddenInput || !previewImage || !removeButton || !errorText || !modal || !canvas || !zoomInput || !cancelButton || !applyButton) {
        return;
      }

      const context = canvas.getContext('2d');
      if (!context) {
        return;
      }

      let image = null;
      let scale = 1;
      let minScale = 1;
      let offsetX = 0;
      let offsetY = 0;

      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragOriginX = 0;
      let dragOriginY = 0;

      const fallback = previewImage.getAttribute('data-fallback') || '';

      const setError = (message) => {
        errorText.textContent = message;
      };

      const clampOffset = () => {
        if (!image) return;
        const halfWidth = (image.width * scale) / 2;
        const halfHeight = (image.height * scale) / 2;
        const maxOffsetX = Math.max(0, halfWidth - CROP_SIZE / 2);
        const maxOffsetY = Math.max(0, halfHeight - CROP_SIZE / 2);
        offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, offsetX));
        offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, offsetY));
      };

      const draw = () => {
        context.clearRect(0, 0, CROP_SIZE, CROP_SIZE);
        context.fillStyle = '#dbe4ef';
        context.fillRect(0, 0, CROP_SIZE, CROP_SIZE);

        if (!image) {
          return;
        }

        clampOffset();

        const drawWidth = image.width * scale;
        const drawHeight = image.height * scale;
        const drawX = CROP_SIZE / 2 - drawWidth / 2 + offsetX;
        const drawY = CROP_SIZE / 2 - drawHeight / 2 + offsetY;

        context.drawImage(image, drawX, drawY, drawWidth, drawHeight);

        context.strokeStyle = 'rgba(15,23,42,0.25)';
        context.lineWidth = 1;
        context.strokeRect(0.5, 0.5, CROP_SIZE - 1, CROP_SIZE - 1);
        context.beginPath();
        context.moveTo(CROP_SIZE / 3, 0);
        context.lineTo(CROP_SIZE / 3, CROP_SIZE);
        context.moveTo((CROP_SIZE / 3) * 2, 0);
        context.lineTo((CROP_SIZE / 3) * 2, CROP_SIZE);
        context.moveTo(0, CROP_SIZE / 3);
        context.lineTo(CROP_SIZE, CROP_SIZE / 3);
        context.moveTo(0, (CROP_SIZE / 3) * 2);
        context.lineTo(CROP_SIZE, (CROP_SIZE / 3) * 2);
        context.stroke();
      };

      const openModal = () => {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
      };

      const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        isDragging = false;
      };

      const loadImage = (dataUrl) => {
        const loaded = new Image();
        loaded.onload = () => {
          image = loaded;
          minScale = Math.max(CROP_SIZE / loaded.width, CROP_SIZE / loaded.height);
          scale = minScale;
          offsetX = 0;
          offsetY = 0;
          zoomInput.value = '100';
          openModal();
          draw();
        };
        loaded.src = dataUrl;
      };

      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;

        if (!/^image\\\\/(png|jpe?g|webp)$/i.test(file.type)) {
          setError('File harus berupa JPG, PNG, atau WebP.');
          fileInput.value = '';
          return;
        }

        if (file.size > MAX_SIZE) {
          setError('Ukuran file maksimal 5MB.');
          fileInput.value = '';
          return;
        }

        setError('');
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            loadImage(reader.result);
          }
        };
        reader.readAsDataURL(file);
      });

      zoomInput.addEventListener('input', () => {
        if (!image) return;
        const zoomRatio = Number(zoomInput.value) / 100;
        scale = minScale * zoomRatio;
        draw();
      });

      canvas.addEventListener('pointerdown', (event) => {
        if (!image) return;
        isDragging = true;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        dragOriginX = offsetX;
        dragOriginY = offsetY;
        canvas.setPointerCapture(event.pointerId);
      });

      canvas.addEventListener('pointermove', (event) => {
        if (!image || !isDragging) return;
        offsetX = dragOriginX + (event.clientX - dragStartX);
        offsetY = dragOriginY + (event.clientY - dragStartY);
        draw();
      });

      const stopDrag = () => {
        isDragging = false;
      };

      canvas.addEventListener('pointerup', stopDrag);
      canvas.addEventListener('pointercancel', stopDrag);
      canvas.addEventListener('pointerleave', stopDrag);

      cancelButton.addEventListener('click', () => {
        closeModal();
        fileInput.value = '';
      });

      applyButton.addEventListener('click', () => {
        if (!image) {
          closeModal();
          return;
        }

        const output = document.createElement('canvas');
        output.width = OUTPUT_SIZE;
        output.height = OUTPUT_SIZE;
        const outputCtx = output.getContext('2d');
        if (!outputCtx) {
          return;
        }

        const ratio = OUTPUT_SIZE / CROP_SIZE;
        const drawWidth = image.width * scale * ratio;
        const drawHeight = image.height * scale * ratio;
        const drawX = (CROP_SIZE / 2 - (image.width * scale) / 2 + offsetX) * ratio;
        const drawY = (CROP_SIZE / 2 - (image.height * scale) / 2 + offsetY) * ratio;

        outputCtx.fillStyle = '#dbe4ef';
        outputCtx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
        outputCtx.drawImage(image, drawX, drawY, drawWidth, drawHeight);

        const result = output.toDataURL('image/webp', 0.86);
        if (result.length > 1_500_000) {
          setError('Hasil crop terlalu besar. Coba turunkan zoom atau gunakan gambar dengan detail lebih rendah.');
          return;
        }

        setError('');
        hiddenInput.value = result;
        previewImage.src = result;

        closeModal();
        fileInput.value = '';
      });

      removeButton.addEventListener('click', () => {
        hiddenInput.value = '';
        previewImage.src = fallback;
        fileInput.value = '';
        setError('');
      });

      modal.addEventListener('click', (event) => {
        if (event.target === modal) {
          closeModal();
        }
      });

      window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
          closeModal();
        }
      });
    })();
  <\/script> `])), error && renderTemplate`${maybeRenderHead()}<div class="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"> ${error} </div>`, saved && renderTemplate`<div class="mb-4 rounded-xl border border-teal-300 bg-teal-50 px-4 py-3 text-sm text-teal-700">
Profile berhasil diperbarui.
</div>`, addAttribute(profile?.name, "value"), addAttribute(profile?.headlineId, "value"), addAttribute(profile?.headlineEn, "value"), profile?.aboutId, profile?.aboutEn, addAttribute(avatarValue, "value"), addAttribute(avatarPreview, "src"), addAttribute(fallbackAvatar, "data-fallback"), addAttribute(profile?.location, "value"), addAttribute(profile?.email, "value"), addAttribute(profile?.phone, "value"), addAttribute(profile?.githubUrl, "value"), addAttribute(profile?.linkedinUrl, "value"), addAttribute(profile?.websiteUrl, "value")) })}`;
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/profile.astro", void 0);

const $$file = "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/pages/dashboard/profile.astro";
const $$url = "/dashboard/profile";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Profile,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
